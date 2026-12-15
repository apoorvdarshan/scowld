import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import fc from "fast-check";
import { describe, expect, it, vi } from "vitest";

// public/assets/visits.js is a classic script, so each test runs the shipped
// file in its own context with a fake footer, storage and fetch. fetch is always
// a mock: no test sends a visit to the live counter.
const source = readFileSync(new URL("../public/assets/visits.js", import.meta.url), "utf8");
const COUNTER = "https://visits.apoorvdarshan.com/v1/scowld";
const today = new Date().toISOString().slice(0, 10);

const reply = (body, status = 200) => ({ ok: status >= 200 && status < 300, status, json: async () => body });

async function load({
  protocol = "https:",
  hostname = "www.scowld.xyz",
  visitDay,
  storageBlocked = false,
  response = reply({ site: "scowld", visits: 1234 }),
} = {}) {
  const counter = { hidden: true, textContent: "" };
  const stored = new Map(visitDay === undefined ? [] : [["visit-day", visitDay]]);
  const storage = (action) => (...args) => {
    if (storageBlocked) throw new Error("The operation is insecure.");
    return action(...args);
  };
  const fetch = vi.fn(async () => {
    if (response instanceof Error) throw response;
    return response;
  });
  runInNewContext(source, {
    document: { querySelectorAll: (selector) => (selector === ".footer-visits" ? [counter] : []) },
    location: { protocol, hostname },
    localStorage: {
      getItem: storage((key) => stored.get(key) ?? null),
      setItem: storage((key, value) => stored.set(key, String(value))),
    },
    fetch,
  });
  // The mock answers at once, so one turn of the event loop settles the script.
  await new Promise((resolve) => setTimeout(resolve, 0));
  return { counter, fetch, stored };
}

const method = (fetch) => fetch.mock.calls[0][1].method;

describe("footer visitor count", () => {
  it("adds this browser's first visit of the day and shows the total", async () => {
    const { counter, fetch, stored } = await load();
    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch.mock.calls[0][0]).toBe(COUNTER);
    expect(method(fetch)).toBe("POST");
    expect(counter.hidden).toBe(false);
    expect(counter.textContent).toBe("1,234 visitors");
    expect(stored.get("visit-day")).toBe(today);
  });

  it("only reads the count once today's visit is counted", async () => {
    expect(method((await load({ visitDay: today })).fetch)).toBe("GET");
    expect(method((await load({ visitDay: "2026-01-01" })).fetch)).toBe("POST");
  });

  it("says 1 visitor for a count of one", async () => {
    const { counter } = await load({ response: reply({ site: "scowld", visits: 1 }) });
    expect(counter.textContent).toBe("1 visitor");
  });

  it("only reads the count when storage is blocked, so it can't inflate it", async () => {
    const { counter, fetch } = await load({ storageBlocked: true });
    expect(method(fetch)).toBe("GET");
    expect(counter.textContent).toBe("1,234 visitors");
  });

  it("stays hidden and remembers nothing when the count can't load", async () => {
    const failures = [
      reply({ error: "unknown site" }, 404),
      reply({ error: "forbidden" }, 403),
      reply({ site: "scowld", visits: 0 }),
      reply({ site: "scowld", visits: "12" }),
      reply(null),
      { ok: true, status: 200, json: async () => { throw new SyntaxError("Unexpected token"); } },
      new TypeError("Failed to fetch"),
    ];
    for (const response of failures) {
      const { counter, stored } = await load({ response });
      expect(counter.hidden).toBe(true);
      expect(counter.textContent).toBe("");
      expect(stored.has("visit-day")).toBe(false);
    }
  });

  it("never runs in local development", async () => {
    for (const [protocol, hostname] of [["http:", "localhost"], ["https:", "localhost"], ["https:", "127.0.0.1"], ["http:", "www.scowld.xyz"]]) {
      expect((await load({ protocol, hostname })).fetch).not.toHaveBeenCalled();
    }
  });

  it("shows only a whole positive count, whatever the counter returns", async () => {
    const visits = fc.oneof(fc.integer(), fc.double(), fc.jsonValue());
    await fc.assert(fc.asyncProperty(fc.oneof(fc.record({ visits }), fc.jsonValue()), async (body) => {
      const { counter } = await load({ visitDay: today, response: reply(body) });
      const shown = Number.isInteger(body?.visits) && body.visits > 0;
      expect(counter.hidden).toBe(!shown);
      if (shown) expect(counter.textContent).toMatch(body.visits === 1 ? /^1 visitor$/ : /^\d{1,3}(,\d{3})* visitors$/);
      else expect(counter.textContent).toBe("");
    }));
  });

  it("is allowed to reach the counter by the Content-Security-Policy", () => {
    const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
    expect(headers).toMatch(/connect-src [^;]*https:\/\/visits\.apoorvdarshan\.com[ ;]/);
  });
});

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { checkSite, resolvePath } from "../scripts/check-site.js";

const root = fileURLToPath(new URL("../public", import.meta.url));

describe("static site", () => {
  it("passes every page, link, JSON-LD and sitemap check", () => {
    expect(checkSite(root)).toEqual([]);
  });

  it("resolves paths the way the assets binding serves them", () => {
    expect(resolvePath(root, "/")).toMatch(/public\/index\.html$/);
    expect(resolvePath(root, "/privacy")).toMatch(/public\/privacy\.html$/);
    expect(resolvePath(root, "/blog")).toMatch(/public\/blog\.html$/);
    expect(resolvePath(root, "/blog/bring-your-own-key-ai-app")).toMatch(/bring-your-own-key-ai-app\.html$/);
    expect(resolvePath(root, "/media/bella.mp4")).toMatch(/media\/bella\.mp4$/);
    expect(resolvePath(root, "/no-such-page")).toBeNull();
  });

  it("lets pages load Cloudflare Web Analytics and the visitor count, and nothing else from outside", () => {
    const policy = readFileSync(join(root, "_headers"), "utf8").match(/Content-Security-Policy: (.+)/)[1];
    const directives = Object.fromEntries(policy.split(";").map((directive) => {
      const [name, ...sources] = directive.trim().split(/\s+/);
      return [name, sources];
    }));
    expect(directives["script-src"]).toEqual(["'self'", "https://static.cloudflareinsights.com"]);
    expect(directives["connect-src"]).toEqual(["'self'", "https://visits.apoorvdarshan.com", "https://cloudflareinsights.com"]);
    const outside = Object.values(directives).flat().filter((source) => /^https?:/.test(source));
    expect(outside.sort()).toEqual([
      "https://cloudflareinsights.com",
      "https://static.cloudflareinsights.com",
      "https://visits.apoorvdarshan.com",
    ]);
  });

  it("rejects a lookalike canonical host and inline scripts in any case", () => {
    const dir = mkdtempSync(join(tmpdir(), "scowld-site-"));
    try {
      writeFileSync(join(dir, "index.html"), `<!DOCTYPE html>
<html lang="en"><head><title>T</title><meta name="description" content="D">
<link rel="canonical" href="https://www.scowld.xyz.example.com/"></head>
<body><h1>T</h1><SCRIPT>alert(1)</SCRIPT><p STYLE="color:red" onClick="x()">x</p></body></html>`);
      writeFileSync(join(dir, "404.html"), "");
      writeFileSync(join(dir, "sitemap.xml"), "<urlset></urlset>");
      const problems = checkSite(dir).join("\n");
      expect(problems).toContain("is not on https://www.scowld.xyz");
      expect(problems).toContain("inline <script>");
      expect(problems).toContain("inline style attribute");
      expect(problems).toContain("inline event handler");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});

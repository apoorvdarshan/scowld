// The copyright year in the footer follows the calendar. The year in the HTML is the fallback.
for (const year of document.querySelectorAll("[data-year]")) year.textContent = String(new Date().getFullYear());

// The visitor count in the footer, from the shared counter at
// visits.apoorvdarshan.com. A browser adds a visit (POST) at most once a day
// and otherwise only reads the count (GET); the counter also ignores a
// browser's repeat visits within six hours. It runs only on the deployed site,
// and if the count can't be loaded the footer simply shows none.
(() => {
  const counters = document.querySelectorAll(".footer-visits");
  if (counters.length === 0) return;
  if (location.protocol !== "https:" || /^(localhost|127\.|\[::1\])/.test(location.hostname)) return;

  const visitDayKey = "visit-day";
  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(visitDayKey) === today;
  } catch {
    // Storage is blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }

  fetch("https://visits.apoorvdarshan.com/v1/scowld", {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      const visits = data?.visits;
      if (!Number.isInteger(visits) || visits <= 0) return;
      try {
        localStorage.setItem(visitDayKey, today);
      } catch {
        // Storage is blocked: the count still shows.
      }
      const label = new Intl.NumberFormat("en-US").format(visits) + (visits === 1 ? " visitor" : " visitors");
      for (const counter of counters) {
        counter.textContent = label;
        counter.hidden = false;
      }
    })
    .catch(() => {});
})();

const STORAGE_KEY = "eshat_portfolio_activity_v1";

function readActivity() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function saveActivity(activity) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activity.slice(-1000)));
  } catch {
    // Storage may be unavailable or full; the portfolio should still work.
  }
}

function record(type, label) {
  const activity = readActivity();
  activity.push({ type, label, time: new Date().toISOString() });
  saveActivity(activity);
}

export function startLocalAnalytics() {
  record("visit", document.title || "Portfolio");

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#")) return;

    let type = "link";
    let label = (link.innerText || link.getAttribute("aria-label") || href)
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, 80);

    if (href.startsWith("mailto:")) {
      type = "email";
      label = "Email";
    } else {
      try {
        const url = new URL(href, window.location.href);
        const host = url.hostname.toLowerCase();
        if (host.includes("instagram.com")) { type = "social"; label = "Instagram"; }
        else if (host.includes("linkedin.com")) { type = "social"; label = "LinkedIn"; }
        else if (host.includes("contra.com")) { type = "social"; label = "Contra"; }
        else if (host !== window.location.hostname) { type = "project"; }
      } catch {
        // Ignore malformed links.
      }
    }

    record(type, label || "Link");
  }, true);
}

export { STORAGE_KEY, readActivity, saveActivity };

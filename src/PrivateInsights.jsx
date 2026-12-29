import { useMemo, useState } from "react";
import { ArrowLeft, Trash2, Eye, MousePointerClick, Globe, Mail } from "lucide-react";
import { readActivity, saveActivity } from "./localAnalytics.js";

function formatDate(value) {
  return new Date(value).toLocaleString([], {
    month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
  });
}

export default function PrivateInsights() {
  const [activity, setActivity] = useState(() => readActivity());
  const [range, setRange] = useState("7");
  const now = Date.now();
  const cutoff = range === "all" ? 0 : now - Number(range) * 24 * 60 * 60 * 1000;
  const filtered = useMemo(
    () => activity.filter((item) => new Date(item.time).getTime() >= cutoff),
    [activity, cutoff]
  );

  const visits = filtered.filter((item) => item.type === "visit").length;
  const projects = filtered.filter((item) => item.type === "project").length;
  const socials = filtered.filter((item) => item.type === "social").length;
  const emails = filtered.filter((item) => item.type === "email").length;

  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));
    const next = new Date(date);
    next.setDate(next.getDate() + 1);
    const count = filtered.filter((item) => {
      const time = new Date(item.time).getTime();
      return item.type === "visit" && time >= date.getTime() && time < next.getTime();
    }).length;
    return { label: date.toLocaleDateString([], { weekday: "short" }), count };
  });
  const max = Math.max(1, ...days.map((day) => day.count));

  function clearActivity() {
    if (!window.confirm("Clear all activity saved in this browser?")) return;
    saveActivity([]);
    setActivity([]);
  }

  return (
    <main className="insights-page">
      <div className="insights-wrap">
        <header className="insights-topbar">
          <a href="/" className="insights-back"><ArrowLeft size={15} /> Back to portfolio</a>
          <span className="insights-private">PRIVATE · LOCAL ACTIVITY</span>
        </header>

        <section className="insights-heading">
          <p className="insights-kicker">ESHAT JUBAYER / SITE ACTIVITY</p>
          <h1>Insights</h1>
          <p>Activity saved in this browser only.</p>
        </section>

        <div className="insights-controls" aria-label="Date range">
          {[ ["7", "7 days"], ["30", "30 days"], ["all", "All time"] ].map(([value, label]) => (
            <button key={value} className={range === value ? "active" : ""} onClick={() => setRange(value)}>{label}</button>
          ))}
        </div>

        <section className="insights-metrics">
          <article className="insights-metric"><span><Eye size={16} /> Visits</span><strong>{visits}</strong><small>Portfolio page loads</small></article>
          <article className="insights-metric"><span><MousePointerClick size={16} /> Project clicks</span><strong>{projects}</strong><small>External project links</small></article>
          <article className="insights-metric"><span><Globe size={16} /> Social clicks</span><strong>{socials}</strong><small>Instagram, LinkedIn, Contra</small></article>
          <article className="insights-metric"><span><Mail size={16} /> Email clicks</span><strong>{emails}</strong><small>Mail links clicked</small></article>
        </section>

        <section className="insights-panel">
          <div className="insights-panel-head"><div><h2>Visits over the last 7 days</h2><p>Daily portfolio page loads</p></div><span className="insights-total">{days.reduce((sum, day) => sum + day.count, 0)} visits</span></div>
          <div className="insights-chart">
            {days.map((day) => <div className="insights-bar-wrap" key={day.label}><strong>{day.count || ""}</strong><div className="insights-bar-track"><i style={{ height: `${day.count ? Math.max(7, day.count / max * 100) : 0}%` }} /></div><small>{day.label}</small></div>)}
          </div>
        </section>

        <section className="insights-panel insights-activity-panel">
          <div className="insights-panel-head"><div><h2>Recent activity</h2><p>Latest actions recorded on this browser</p></div><button className="insights-clear" onClick={clearActivity}><Trash2 size={13} /> Clear activity</button></div>
          {filtered.length ? <div className="insights-activity-list">{[...filtered].reverse().slice(0, 40).map((item, index) => <div className="insights-activity-row" key={`${item.time}-${index}`}><span className={`insights-dot ${item.type}`} /><span className="insights-event">{item.type === "visit" ? "Page visit" : item.type === "project" ? "Project click" : item.type === "social" ? "Social click" : item.type === "email" ? "Email click" : "Link click"}</span><strong>{item.label}</strong><time>{formatDate(item.time)}</time></div>)}</div> : <div className="insights-empty">No activity recorded yet. Visit your portfolio in this browser to start collecting activity.</div>}
        </section>
        <p className="insights-footnote">Local browser storage only. This dashboard does not collect or combine activity from other visitors or devices.</p>
      </div>
    </main>
  );
}

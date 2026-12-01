import { useEffect, useRef, useState } from "react";
import { github } from "../data";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Repo = {
  id: number; name: string; html_url: string; description: string | null;
  language: string | null; stargazers_count: number; forks_count: number;
  pushed_at: string; fork: boolean;
};
type User = { public_repos: number; followers: number; html_url: string };
type Contrib = { total: { lastYear: number }; contributions: Day[] };

const LANG: Record<string, string> = {
  TypeScript: "#3178c6", JavaScript: "#f1e05a", HTML: "#e34c26", CSS: "#563d7c",
  Python: "#3572a5", Kotlin: "#a97bff", Dart: "#00b4ab", Java: "#b07219", Shell: "#89e051",
};

// Cached for the browser session so GitHub's anonymous rate limit is not hit.
async function cached<T>(key: string, url: string): Promise<T> {
  try {
    const raw = sessionStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch { /* storage unavailable */ }
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  const data = (await res.json()) as T;
  try { sessionStorage.setItem(key, JSON.stringify(data)); } catch { /* ignore */ }
  return data;
}

function ago(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return "today";
  if (days < 31) return `${days} day${days > 1 ? "s" : ""} ago`;
  const m = Math.floor(days / 30);
  return m < 12 ? `${m} mo ago` : `${Math.floor(days / 365)} yr ago`;
}

function stats(days: Day[]) {
  let best = 0, longest = 0, run = 0;
  for (const d of days) {
    best = Math.max(best, d.count);
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--; // today not finished yet
  for (; i >= 0 && days[i].count > 0; i--) current++;
  return { best, longest, current };
}

// Columns are weeks (Sunday first), padded so day-of-week rows line up.
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  let col: (Day | null)[] = Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
  for (const d of days) {
    col.push(d);
    if (col.length === 7) { weeks.push(col); col = []; }
  }
  if (col.length) { while (col.length < 7) col.push(null); weeks.push(col); }
  return weeks;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const Mark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

export default function GitHub() {
  const u = github.user;
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [contrib, setContrib] = useState<Contrib | null>(null);
  const [failed, setFailed] = useState(false);
  const heat = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    Promise.allSettled([
      cached<User>(`gh-user-${u}`, `https://api.github.com/users/${u}`),
      cached<Repo[]>(`gh-repos-${u}`, `https://api.github.com/users/${u}/repos?sort=pushed&per_page=30`),
      cached<Contrib>(`gh-contrib-${u}`, `https://github-contributions-api.jogruber.de/v4/${u}?y=last`),
    ]).then(([a, b, c]) => {
      if (!alive) return;
      if (a.status === "fulfilled") setUser(a.value);
      if (b.status === "fulfilled") setRepos(b.value.filter((r) => !r.fork).slice(0, 6));
      if (c.status === "fulfilled") setContrib(c.value);
      if (a.status === "rejected" && b.status === "rejected" && c.status === "rejected") setFailed(true);
    });
    return () => { alive = false; };
  }, [u]);

  // Show the newest weeks first on small screens.
  useEffect(() => {
    if (heat.current) heat.current.scrollLeft = heat.current.scrollWidth;
  }, [contrib]);

  const days = contrib?.contributions ?? [];
  const weeks = days.length ? toWeeks(days) : [];
  const st = days.length ? stats(days) : null;

  // Month labels at the first week that starts a new month.
  const labels: { col: number; text: string }[] = [];
  let lastMonth = -1;
  weeks.forEach((w, i) => {
    const first = w.find(Boolean);
    if (!first) return;
    const m = new Date(`${first.date}T00:00:00Z`).getUTCMonth();
    if (m !== lastMonth) { labels.push({ col: i + 1, text: MONTHS[m] }); lastMonth = m; }
  });

  return (
    <section id="github">
      <div className="gh-head">
        <p className="label plain">GitHub</p>
        <a href={`https://github.com/${u}`} target="_blank" rel="noopener noreferrer">@{u} ↗</a>
      </div>

      {failed && (
        <p className="lead">
          GitHub data could not be loaded right now.{" "}
          <a className="ulink" href={`https://github.com/${u}`} target="_blank" rel="noopener noreferrer">Open my profile</a>
        </p>
      )}

      <div className="gh-card">
        <div className="gh-top">
          <span className="gh-mark"><Mark /></span>
          <div>
            <b className="gh-total">{contrib ? contrib.total.lastYear.toLocaleString() : "…"} <span>contributions</span></b>
            <p>in the last year</p>
          </div>
          <a className="pill main gh-follow" href={`https://github.com/${u}`} target="_blank" rel="noopener noreferrer">
            <Mark /> Follow
          </a>
        </div>

        {weeks.length > 0 && (
          <div className="heatwrap" ref={heat}>
            <div className="heat-inner">
              <div className="months" style={{ gridTemplateColumns: `repeat(${weeks.length}, 10px)` }}>
                {labels.map((l) => (
                  <span key={l.col} style={{ gridColumn: l.col }}>{l.text}</span>
                ))}
              </div>
              <div className="heat-row">
                <div className="wd"><span style={{ gridRow: 2 }}>Mon</span><span style={{ gridRow: 4 }}>Wed</span><span style={{ gridRow: 6 }}>Fri</span></div>
                <div className="heat" role="img" aria-label={`${contrib?.total.lastYear} contributions in the last year`}>
                  {weeks.flat().map((d, i) =>
                    d ? <i key={d.date} className={`cell l${d.level}`} title={`${d.count} contributions on ${d.date}`} /> : <i key={`e${i}`} className="cell e" />
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="gh-stats">
          {st && (
            <>
              <span><b>{st.current}</b> day streak</span>
              <span><b>{st.longest}</b> longest streak</span>
              <span><b>{st.best}</b> best day</span>
            </>
          )}
          {user && (
            <>
              <span><b>{user.public_repos}</b> public repos</span>
              <span><b>{user.followers}</b> followers</span>
            </>
          )}
          <span className="legend" aria-hidden="true">
            Less <i className="cell l0" /><i className="cell l1" /><i className="cell l2" /><i className="cell l3" /><i className="cell l4" /> More
          </span>
        </div>
      </div>

      {repos && repos.length > 0 && (
        <div className="repos">
          {repos.map((r) => (
            <a key={r.id} className="repo" href={r.html_url} target="_blank" rel="noopener noreferrer">
              <h3>{r.name}</h3>
              <p>{r.description ?? "No description yet."}</p>
              <div className="repo-meta">
                {r.language && (
                  <span><i className="ldot" style={{ background: LANG[r.language] ?? "#8b8b94" }} />{r.language}</span>
                )}
                <span>☆ {r.stargazers_count}</span>
                {r.forks_count > 0 && <span>⑂ {r.forks_count}</span>}
                <span>Updated {ago(r.pushed_at)}</span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

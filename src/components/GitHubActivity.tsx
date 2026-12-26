import React, { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { profile } from "../data/profile";

type Repo = {
  name: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
  stargazers_count: number;
  fork: boolean;
  description: string | null;
};

type Activity = {
  publicRepos: number;
  languages: { name: string; count: number }[];
  recent: Repo[];
};

const CACHE_KEY = "gh-activity-v1";
const CACHE_TTL = 1000 * 60 * 30;

const ui = {
  title: { en: "Recently on GitHub", fr: "Récemment sur GitHub", ar: "حديثاً على GitHub" },
  repos: { en: "public repositories", fr: "dépôts publics", ar: "مستودع عام" },
  languages: { en: "Most used languages", fr: "Langages les plus utilisés", ar: "اللغات الأكثر استخداماً" },
  contributions: { en: "Contributions, last 12 months", fr: "Contributions, 12 derniers mois", ar: "المساهمات خلال 12 شهراً" },
  error: {
    en: "GitHub is resting right now. See everything on my profile.",
    fr: "GitHub fait une pause. Tout est sur mon profil.",
    ar: "GitHub غير متاح حالياً. كل شيء موجود في حسابي.",
  },
  profile: { en: "Open profile", fr: "Voir le profil", ar: "فتح الحساب" },
};

const loadActivity = async (): Promise<Activity> => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
    if (cached && Date.now() - cached.at < CACHE_TTL) return cached.data;
  } catch {
    // ignore cache errors
  }

  const signal = AbortSignal.timeout(8000);
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${profile.handle}`, { signal }),
    fetch(`https://api.github.com/users/${profile.handle}/repos?per_page=100&sort=pushed`, { signal }),
  ]);
  if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");
  const user = await userRes.json();
  const repos: Repo[] = (await reposRes.json()).filter((r: Repo) => !r.fork);

  const counts = new Map<string, number>();
  repos.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1));
  const languages = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const data: Activity = {
    publicRepos: user.public_repos,
    languages,
    recent: repos.filter((r) => r.name !== profile.handle).slice(0, 4),
  };
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // ignore
  }
  return data;
};

const GitHubActivity: React.FC = () => {
  const { tr, language } = useLanguage();
  const [data, setData] = useState<Activity | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadActivity()
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const relative = new Intl.RelativeTimeFormat(language, { numeric: "auto" });
  const ago = (iso: string) => {
    const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
    if (Math.abs(days) < 30) return relative.format(days, "day");
    if (Math.abs(days) < 365) return relative.format(Math.round(days / 30), "month");
    return relative.format(Math.round(days / 365), "year");
  };
  const total = data?.languages.reduce((sum, l) => sum + l.count, 0) || 1;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl">{tr(ui.title)}</h3>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[2.75rem] items-center">
          {tr(ui.profile)}
        </a>
      </div>

      {failed ? (
        <p className="box p-6 text-muted">{tr(ui.error)}</p>
      ) : (
        <div className="box grid gap-x-12 gap-y-8 p-5 sm:p-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-lg">
              <span className="font-bold text-heading">{data ? data.publicRepos : "…"}</span> {tr(ui.repos)}
            </p>
            <p className="mt-5 text-base text-muted">{tr(ui.languages)}</p>
            <ul className="mt-1 flex min-h-[3.5rem] flex-wrap content-start gap-x-5">
              {data?.languages.map((l) => (
                <li key={l.name}>
                  <span className="font-semibold text-heading">{l.name}</span>{" "}
                  <span className="text-muted">{Math.round((l.count / total) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>

          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7">
            {(data?.recent ?? Array.from({ length: 4 }, () => null)).map((r, i) => (
              <li key={r?.name ?? i} className="min-h-[4.5rem]">
                {r && (
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group block py-1.5">
                    <span className="block truncate font-semibold text-heading transition-colors duration-200 group-hover:text-accent">
                      <bdi>{r.name}</bdi>
                    </span>
                    <span className="text-base text-muted">
                      {[r.language, ago(r.pushed_at)].filter(Boolean).join(language === "ar" ? "، " : ", ")}
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>

          {/* the chart is drawn for white pages; inverting it (and turning the hue back) suits the dark theme */}
          <div className="overflow-x-auto lg:col-span-12" dir="ltr">
            <img
              src={`https://ghchart.rshah.org/216e39/${profile.handle}`}
              alt={tr(ui.contributions)}
              loading="lazy"
              width={663}
              height={104}
              className="h-auto w-full min-w-[640px] dark:hue-rotate-180 dark:invert"
              // on narrow screens the chart scrolls sideways: start at the latest weeks
              onLoad={(e) => (e.currentTarget.parentElement!.scrollLeft = e.currentTarget.scrollWidth)}
              onError={(e) => (e.currentTarget.parentElement!.style.display = "none")}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubActivity;

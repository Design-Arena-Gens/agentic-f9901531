"use client";

import { Fragment } from "react";
import clsx from "clsx";
import { TrophyIcon, FireIcon, Cog6ToothIcon, GlobeAltIcon } from "@heroicons/react/24/outline";

import { useAppState } from "@/components/providers/AppStateProvider";
import { achievements, leaderboard } from "@/lib/sampleData";

const statCards = [
  {
    id: "time",
    label: "Time spent this week",
    value: "4h 20m",
    subtext: "+35% vs. last week",
    gradientClasses: ["bg-gradient-to-br", "from-teal-500", "to-sunshine-400"],
  },
  {
    id: "words",
    label: "Words mastered",
    value: "182",
    subtext: "20 pending review",
    gradientClasses: ["bg-gradient-to-br", "from-purple-500", "to-indigo-400"],
  },
  {
    id: "accuracy",
    label: "Quiz accuracy",
    value: "92%",
    subtext: "+8% improvement",
    gradientClasses: ["bg-gradient-to-br", "from-emerald-500", "to-teal-400"],
  },
];

const settingsOptions = [
  {
    id: "language",
    icon: GlobeAltIcon,
    label: "Learning language",
    value: "Spanish",
  },
  {
    id: "notifications",
    icon: FireIcon,
    label: "Daily reminder",
    value: "7:30 PM",
  },
  {
    id: "goal",
    icon: TrophyIcon,
    label: "Daily goal",
    value: "30 XP",
  },
  {
    id: "preferences",
    icon: Cog6ToothIcon,
    label: "Practice focus",
    value: "Pronunciation",
  },
];

export function ProfileOverview() {
  const { state } = useAppState();

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-teal-500 via-teal-500/90 to-teal-600 p-6 text-white shadow-glow">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="text-sm uppercase tracking-[0.3em] text-white/80">Polyglot journey</span>
            <h1 className="text-3xl font-black sm:text-4xl">Hola, Explorer!</h1>
            <p className="max-w-xl text-sm text-white/80">
              Keep your streak alive and unlock new worlds of vocabulary with tailored paths crafted just for you.
            </p>
          </div>
          <div className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold backdrop-blur">
            <p>Current streak</p>
            <p className="text-2xl font-black">{state.streak} days 🔥</p>
          </div>
        </div>
      </section>

      <section aria-label="Learning statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statCards.map((stat) => (
          <div
            key={stat.id}
            className={clsx(
              "rounded-3xl border border-slate-100 bg-white p-5 shadow-card",
              "relative overflow-hidden"
            )}
          >
            <div className={clsx("absolute -right-16 -top-16 h-32 w-32 rounded-full opacity-20 blur-3xl", ...stat.gradientClasses)} />
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-teal-600">{stat.subtext}</p>
          </div>
        ))}
        <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Total XP</p>
          <p className="mt-3 text-3xl font-black text-slate-900">{state.points.toLocaleString()} pts</p>
          <p className="mt-1 text-sm font-medium text-teal-600">Level 12 • Next reward in 480 XP</p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[2fr,1.3fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
          <header className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Achievements</h2>
            <span className="text-sm font-semibold text-teal-600">{state.achievementsEarned.length}/3 unlocked</span>
          </header>
          <ul className="mt-4 space-y-4">
            {achievements.map((achievement) => (
              <li
                key={achievement.id}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div
                  aria-hidden
                  className={clsx(
                    "flex h-12 w-12 items-center justify-center rounded-full text-xl",
                    achievement.earned ? "bg-teal-500 text-white" : "bg-white text-teal-500 border border-teal-200"
                  )}
                >
                  🏅
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-slate-800">{achievement.title}</h3>
                  <p className="text-xs text-slate-500">{achievement.description}</p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={achievement.progress}>
                    <div
                      className={clsx(
                        "h-2 rounded-full bg-gradient-to-r from-teal-400 to-sunshine-400 transition-all",
                        achievement.earned ? "shadow-glow" : ""
                      )}
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <header className="flex items-center gap-2">
              <FireIcon className="h-6 w-6 text-sunshine-500" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">Leaderboard</h2>
            </header>
            <ol className="mt-4 space-y-3" aria-label="Weekly leaderboard">
              {leaderboard.map((entry, idx) => (
                <li
                  key={entry.id}
                  className={clsx(
                    "flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold",
                    entry.name === "You"
                      ? "border-teal-300 bg-teal-50 text-teal-700"
                      : "border-slate-100 bg-slate-50 text-slate-600"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="text-lg text-slate-400">#{idx + 1}</span>
                    <span>{entry.name}</span>
                    <span className="text-xs uppercase tracking-wide text-slate-400">{entry.country}</span>
                  </span>
                  <span>
                    {entry.points.toLocaleString()} pts • 🔥{entry.streak}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <header className="flex items-center gap-2">
              <Cog6ToothIcon className="h-6 w-6 text-teal-500" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">Preferences</h2>
            </header>
            <dl className="mt-4 space-y-3">
              {settingsOptions.map((setting) => (
                <Fragment key={setting.id}>
                  <dt className="flex items-center gap-3 text-sm font-semibold text-slate-600">
                    <setting.icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
                    {setting.label}
                  </dt>
                  <dd className="ml-8 text-sm text-slate-500">{setting.value}</dd>
                </Fragment>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}

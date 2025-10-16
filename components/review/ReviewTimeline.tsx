"use client";

import clsx from "clsx";
import { useAppState } from "@/components/providers/AppStateProvider";
import type { ReviewItem } from "@/lib/sampleData";

type Props = {
  items: ReviewItem[];
};

const difficultyColors: Record<ReviewItem["difficulty"], string> = {
  easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
  medium: "bg-sunshine-400/15 text-amber-700 border-amber-200",
  hard: "bg-rose-100 text-rose-600 border-rose-200",
};

export function ReviewTimeline({ items }: Props) {
  const { recordReview } = useAppState();

  return (
    <section className="space-y-6" aria-label="Scheduled reviews">
      {items.map((item) => (
        <article
          key={item.id}
          className="relative flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:shadow-glow"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span
                className={clsx(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase",
                  difficultyColors[item.difficulty]
                )}
              >
                {item.difficulty} • Stage {item.stage}
              </span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">{item.term}</h3>
              <p className="text-sm text-slate-600">{item.definition}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-teal-600">
              Next review in <span className="text-teal-700">{item.nextReview}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-700">Example</p>
            <p>{item.example}</p>
          </div>

          <div className="flex flex-wrap gap-3" role="group" aria-label="Review response options">
            {([
              ["again", "Try again", "bg-rose-500 text-white"],
              ["hard", "Hard", "bg-amber-100 text-amber-800"],
              ["good", "Good", "bg-teal-500 text-white"],
              ["easy", "Easy", "bg-emerald-500 text-white"],
            ] as const).map(([value, label, classes]) => (
              <button
                key={value}
                type="button"
                onClick={() => recordReview(item.id, value)}
                className={clsx(
                  "rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500",
                  classes
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

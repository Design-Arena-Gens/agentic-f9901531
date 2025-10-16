"use client";

import { ReviewTimeline } from "@/components/review/ReviewTimeline";
import { reviewQueue } from "@/lib/sampleData";
import { useAppState } from "@/components/providers/AppStateProvider";

export default function ReviewPage() {
  const { state } = useAppState();

  return (
    <div className="space-y-8">
      <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-teal-500">Smart review</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900">Stay ahead of forgetting</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Your spaced repetition algorithm schedules reviews when your brain is primed. Mastery stages move faster as you respond with confidence.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-600">
          <span className="rounded-full bg-teal-50 px-4 py-2 text-teal-600">
            {state.reviewHistory.length} recent reviews
          </span>
          <span className="rounded-full bg-sunshine-400/20 px-4 py-2 text-sunshine-700">
            20 cards queued
          </span>
          <span className="rounded-full bg-slate-100 px-4 py-2 text-slate-600">
            Average recall 88%
          </span>
        </div>
      </header>

      <ReviewTimeline items={reviewQueue} />

      <section className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sunshine-400/30 via-white to-teal-100/40 p-6 shadow-card">
        <h2 className="text-lg font-bold text-slate-900">How spacing adapts</h2>
        <dl className="mt-4 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/60 p-4">
            <dt className="font-semibold text-teal-600">Performance tracking</dt>
            <dd>Each button taps into a Leitner system, boosting intervals when you indicate “good” or “easy”.</dd>
          </div>
          <div className="rounded-2xl bg-white/60 p-4">
            <dt className="font-semibold text-teal-600">Memory cues</dt>
            <dd>Difficulty badges and color contrast guide your focus to terms that need extra attention.</dd>
          </div>
          <div className="rounded-2xl bg-white/60 p-4">
            <dt className="font-semibold text-teal-600">Review streaks</dt>
            <dd>Maintain streaks and earn bonus XP by clearing the queue before the timer hits zero.</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

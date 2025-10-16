"use client";

import { SparklesIcon } from "@heroicons/react/24/outline";

import { PracticeDeck } from "@/components/practice/PracticeDeck";
import { practiceDeck } from "@/lib/sampleData";

export default function PracticePage() {
  return (
    <div className="space-y-8">
      <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-teal-500">Practice arena</p>
            <h1 className="mt-2 text-3xl font-black text-slate-900">Sharpen your instincts</h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600">
              Quick, engaging exercises reinforce vocabulary, grammar, pronunciation, and sentence flow. Feel the haptics when you nail it.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-600">
            <SparklesIcon className="h-5 w-5" aria-hidden="true" />
            Combo booster: 3× XP
          </div>
        </div>
      </header>

      <PracticeDeck deck={practiceDeck} />

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
        <h2 className="text-lg font-bold text-slate-900">Why it works</h2>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li>
            <span className="font-semibold text-teal-600">Adaptive difficulty:</span> Questions reshuffle based on your streak and accuracy.
          </li>
          <li>
            <span className="font-semibold text-teal-600">Multisensory cues:</span> Cards respond with color, sound, and haptics for feedback you can feel.
          </li>
          <li>
            <span className="font-semibold text-teal-600">Pronunciation lab:</span> Speech recognition helps you mirror native pacing and tone.
          </li>
        </ul>
      </section>
    </div>
  );
}

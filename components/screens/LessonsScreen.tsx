"use client";

import { useState } from "react";
import { TrophyIcon } from "@heroicons/react/24/solid";

import { useAppState } from "@/components/providers/AppStateProvider";
import { lessons } from "@/lib/sampleData";
import { LessonCard } from "@/components/lessons/LessonCard";

export function LessonsScreen() {
  const { completeLesson, state } = useAppState();
  const [activeLesson, setActiveLesson] = useState<string | null>(lessons[0]?.id ?? null);
  const activeLessonTitle = lessons.find((lesson) => lesson.id === activeLesson)?.title ?? "Choose a lesson";

  const handleStartLesson = (lessonId: string) => {
    setActiveLesson(lessonId);
    const score = Math.round(80 + Math.random() * 20);
    completeLesson(lessonId, score);
  };

  return (
    <div className="space-y-8" role="main">
      <header className="relative overflow-hidden rounded-[2.5rem] border border-teal-200/60 bg-gradient-to-br from-teal-500 via-teal-500/95 to-teal-600 p-6 text-white shadow-glow">
        <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-white/80">Personalized path</p>
          <h1 className="text-3xl font-black leading-tight sm:text-4xl">Level up your fluency today</h1>
          <p className="max-w-2xl text-sm text-white/80">
            Continue your journey with interactive lessons crafted around your strengths. Spaced repetition keeps knowledge fresh while multimedia immerses you in authentic contexts.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5">
            <span className="text-sunshine-300">🔥</span>
            {state.streak}-day streak
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5">
            <TrophyIcon className="h-4 w-4 text-sunshine-400" aria-hidden="true" />
            {state.points.toLocaleString()} pts earned
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5">
            <span role="img" aria-label="Active lesson">
              📘
            </span>
            Active lesson: {activeLessonTitle}
          </div>
        </div>
      </header>

      <section aria-label="Lesson recommendations" className="space-y-6">
        <h2 className="text-lg font-bold text-slate-900">Your next quests</h2>
        <div className="space-y-6">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} onStart={handleStartLesson} />
          ))}
        </div>
      </section>
    </div>
  );
}

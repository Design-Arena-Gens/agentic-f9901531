import { MediaGallery } from "./MediaGallery";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { Lesson } from "@/lib/sampleData";

type LessonCardProps = {
  lesson: Lesson;
  onStart: (lessonId: string) => void;
};

export function LessonCard({ lesson, onStart }: LessonCardProps) {
  return (
    <article
      className="fade-in-up space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition-shadow hover:shadow-glow focus-within:shadow-glow"
      aria-labelledby={`${lesson.id}-title`}
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 id={`${lesson.id}-title`} className="text-xl font-bold text-slate-900">
            {lesson.title}
          </h2>
          <p className="text-sm text-slate-600">{lesson.description}</p>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-teal-400 px-5 py-2 text-sm font-semibold text-white shadow-glow transition-all hover:scale-105 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          onClick={() => onStart(lesson.id)}
        >
          Continue lesson
        </button>
      </header>

      <div className="flex flex-wrap gap-2" aria-label="Lesson focus areas">
        {lesson.focus.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-sunshine-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700"
          >
            {tag}
          </span>
        ))}
      </div>

      <ProgressBar value={lesson.progress} label="Completion" />

      <MediaGallery media={lesson.media} title={lesson.title} />

      <footer className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-slate-700">Spaced repetition schedule</p>
          <p className="text-slate-500">
            Review in <span className="font-bold text-teal-600">2h</span> • Next mastery check <span className="font-bold text-teal-600">Fri</span>
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-full border border-teal-300 bg-white px-4 py-2 text-sm font-semibold text-teal-600 transition hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          onClick={() => onStart(lesson.id)}
        >
          Quick review
        </button>
      </footer>
    </article>
  );
}

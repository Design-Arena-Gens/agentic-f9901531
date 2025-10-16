"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { SparklesIcon, SpeakerWaveIcon, LightBulbIcon, MicrophoneIcon } from "@heroicons/react/24/outline";

import type { PracticeCard } from "@/lib/sampleData";
import { useAppState } from "@/components/providers/AppStateProvider";

type Props = {
  deck: PracticeCard[];
};

const categoryAccent: Record<PracticeCard["category"], string> = {
  Vocabulary: "from-teal-500 to-teal-400",
  Grammar: "from-purple-500 to-indigo-400",
  Pronunciation: "from-orange-500 to-amber-400",
  Construction: "from-rose-500 to-pink-400",
};

const categoryIcon: Record<PracticeCard["category"], JSX.Element> = {
  Vocabulary: <SparklesIcon className="h-5 w-5" aria-hidden="true" />,
  Grammar: <LightBulbIcon className="h-5 w-5" aria-hidden="true" />,
  Pronunciation: <SpeakerWaveIcon className="h-5 w-5" aria-hidden="true" />,
  Construction: <SparklesIcon className="h-5 w-5" aria-hidden="true" />,
};

export function PracticeDeck({ deck }: Props) {
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const card = deck[index];
  const { recordPractice, triggerPositiveFeedback } = useAppState();

  const isPronunciation = card.category === "Pronunciation";

  const progressLabel = `${index + 1} of ${deck.length}`;

  const options = useMemo(() => card.options ?? [], [card.options]);

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
    const correct = option === card.answer;
    recordPractice(card.id, correct);
    if (correct) {
      triggerPositiveFeedback();
    }
  };

  type RecognitionEvent = {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  };

  type RecognitionInstance = {
    lang: string;
    continuous: boolean;
    start: () => void;
    onresult: (event: RecognitionEvent) => void;
  };

  type RecognitionFactory = new () => RecognitionInstance;

  const handlePronunciationCheck = async () => {
    if (typeof window === "undefined") return;
    const recognitionFactory = (window as unknown as {
      SpeechRecognition?: RecognitionFactory;
      webkitSpeechRecognition?: RecognitionFactory;
    }).SpeechRecognition ||
      (window as unknown as {
        webkitSpeechRecognition?: RecognitionFactory;
      }).webkitSpeechRecognition;
    if (!recognitionFactory) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    const recognition = new recognitionFactory();
    recognition.lang = "es-ES";
    recognition.continuous = false;
    recognition.start();
    recognition.onresult = (event: RecognitionEvent) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.toLowerCase?.() ?? "";
      const target = card.prompt.replace(/["'.,!?]/g, "").toLowerCase();
      const correct = transcript.includes(target.split(" ")[0]);
      recordPractice(card.id, correct);
      if (correct) {
        triggerPositiveFeedback();
      }
    };
  };

  const nextCard = () => {
    setSelectedOption(null);
    setShowHint(false);
    setIndex((prev) => (prev + 1) % deck.length);
  };

  return (
    <section
      aria-label="Practice deck"
      className="relative space-y-5"
    >
      <header className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Practice streak</h2>
        <span className="text-sm font-semibold text-teal-600">{progressLabel}</span>
      </header>

      <article
        className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
        role="group"
        aria-roledescription="Practice card"
      >
        <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-gradient-to-br opacity-10 blur-3xl"
          style={{
            backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`,
          }}
        />
        <span
          className={clsx(
            "inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow",
            categoryAccent[card.category]
          )}
        >
          {categoryIcon[card.category]}
          {card.category}
        </span>

        <p className="mt-4 text-lg font-semibold text-slate-900">{card.prompt}</p>

        {card.hint && (
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-sunshine-400 bg-sunshine-400/10 px-4 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-sunshine-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sunshine-500"
            aria-expanded={showHint}
          >
            <LightBulbIcon className="h-4 w-4" aria-hidden="true" />
            {showHint ? "Hide hint" : "Show hint"}
          </button>
        )}

        {showHint && card.hint ? (
          <p className="mt-2 rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-600" role="note">
            {card.hint}
          </p>
        ) : null}

        {isPronunciation ? (
          <button
            type="button"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-sunshine-400 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-sunshine-400"
            onClick={handlePronunciationCheck}
          >
            <MicrophoneIcon className="h-5 w-5" aria-hidden="true" />
            Start pronunciation check
          </button>
        ) : (
          <ul className="mt-6 grid gap-3" role="list">
            {options.map((option) => {
              const isSelected = option === selectedOption;
              const isCorrect = option === card.answer;
              const showCorrect = selectedOption !== null && isCorrect;
              const stateClasses = isSelected
                ? isCorrect
                  ? "border-teal-500 bg-teal-500/10 text-teal-600"
                  : "border-rose-500 bg-rose-500/10 text-rose-600"
                : showCorrect
                ? "border-teal-500 bg-teal-500/5 text-teal-600"
                : "border-slate-200 text-slate-700 hover:border-teal-200";
              return (
                <li key={option}>
                  <button
                    type="button"
                    onClick={() => handleOptionSelect(option)}
                    className={clsx(
                      "w-full rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500",
                      stateClasses
                    )}
                    aria-pressed={isSelected}
                  >
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span>Keep going!</span>
          <button
            type="button"
            onClick={nextCard}
            className="rounded-full border border-transparent px-3 py-1 text-slate-500 transition hover:border-teal-200 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          >
            Next card
          </button>
        </div>
      </article>
    </section>
  );
}

"use client";

import { createContext, ReactNode, useContext, useEffect, useMemo, useReducer } from "react";

type GamificationState = {
  points: number;
  streak: number;
  dailyGoal: number;
  completedLessons: Set<string>;
  practiceHistory: { id: string; correct: boolean; timestamp: number }[];
  reviewHistory: { id: string; performance: "again" | "hard" | "good" | "easy"; timestamp: number }[];
  achievementsEarned: string[];
};

type Action =
  | { type: "COMPLETE_LESSON"; lessonId: string; score: number }
  | { type: "RECORD_PRACTICE"; cardId: string; correct: boolean }
  | { type: "RECORD_REVIEW"; itemId: string; performance: "again" | "hard" | "good" | "easy" }
  | { type: "HYDRATE"; payload: GamificationState };

const initialState: GamificationState = {
  points: 15210,
  streak: 16,
  dailyGoal: 30,
  completedLessons: new Set(["greetings", "travel"]),
  practiceHistory: [],
  reviewHistory: [],
  achievementsEarned: ["streak-7"],
};

const STORAGE_KEY = "polyglot-quest-state";

const hydrateState = (data: GamificationState): GamificationState => ({
  ...data,
  completedLessons: new Set(data.completedLessons),
});

function reducer(state: GamificationState, action: Action): GamificationState {
  switch (action.type) {
    case "HYDRATE":
      return hydrateState(action.payload);
    case "COMPLETE_LESSON": {
      const updatedLessons = new Set(state.completedLessons);
      updatedLessons.add(action.lessonId);
      const bonus = Math.round(150 + action.score * 3);
      const streakBoost = action.score > 90 ? 1 : 0;
      const updatedAchievements = new Set(state.achievementsEarned);
      if (updatedLessons.size >= 3) {
        updatedAchievements.add("lesson-master");
      }
      const baseState = {
        ...state,
        points: state.points + bonus,
        streak: state.streak + streakBoost,
        completedLessons: updatedLessons,
        achievementsEarned: Array.from(updatedAchievements),
      };
      return baseState;
    }
    case "RECORD_PRACTICE": {
      const practiceHistory = [
        { id: action.cardId, correct: action.correct, timestamp: Date.now() },
        ...state.practiceHistory,
      ].slice(0, 20);
      const delta = action.correct ? 30 : 5;
      return {
        ...state,
        points: state.points + delta,
        practiceHistory,
      };
    }
    case "RECORD_REVIEW": {
      const reviewHistory = [
        { id: action.itemId, performance: action.performance, timestamp: Date.now() },
        ...state.reviewHistory,
      ].slice(0, 20);
      const lookup = {
        again: 10,
        hard: 25,
        good: 40,
        easy: 55,
      } as const;
      return {
        ...state,
        points: state.points + lookup[action.performance],
        reviewHistory,
      };
    }
    default:
      return state;
  }
}

type AppStateContextValue = {
  state: GamificationState;
  completeLesson: (lessonId: string, score: number) => void;
  recordPractice: (cardId: string, correct: boolean) => void;
  recordReview: (itemId: string, performance: "again" | "hard" | "good" | "easy") => void;
  triggerPositiveFeedback: () => void;
  triggerNeutralFeedback: () => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

const playSound = (url: string) => {
  if (typeof window === "undefined") return;
  const audio = new Audio(url);
  void audio.play();
};

const vibrate = (pattern: number | number[]) => {
  if (typeof window === "undefined") return;
  if ("vibrate" in navigator) {
    navigator.vibrate(pattern);
  }
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as GamificationState & { completedLessons: string[] };
        dispatch({
          type: "HYDRATE",
          payload: {
            ...parsed,
            completedLessons: new Set(parsed.completedLessons),
          } as GamificationState,
        });
      } catch (error) {
        console.error("Failed to parse stored state", error);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const serialisable: Omit<GamificationState, "completedLessons"> & { completedLessons: string[] } = {
      ...state,
      completedLessons: Array.from(state.completedLessons),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(serialisable));
  }, [state]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      completeLesson: (lessonId, score) => {
        dispatch({ type: "COMPLETE_LESSON", lessonId, score });
        playSound("https://cdn.pixabay.com/download/audio/2021/08/04/audio_c1cd7cd34a.mp3?filename=reward-6282.mp3");
        vibrate([20, 20, 20]);
      },
      recordPractice: (cardId, correct) => {
        dispatch({ type: "RECORD_PRACTICE", cardId, correct });
        if (correct) {
          playSound("https://cdn.pixabay.com/download/audio/2023/04/08/audio_06efbcf11e.mp3?filename=interface-124464.mp3");
          vibrate(35);
        } else {
          playSound("https://cdn.pixabay.com/download/audio/2022/03/15/audio_477b5d4914.mp3?filename=error-126627.mp3");
          vibrate([60, 30, 60]);
        }
      },
      recordReview: (itemId, performance) => {
        dispatch({ type: "RECORD_REVIEW", itemId, performance });
        if (performance === "good" || performance === "easy") {
          playSound("https://cdn.pixabay.com/download/audio/2023/05/23/audio_cb9ec4c916.mp3?filename=soft-announce-146894.mp3");
        }
        vibrate(performance === "again" ? [70, 40, 70] : 20);
      },
      triggerPositiveFeedback: () => {
        playSound("https://cdn.pixabay.com/download/audio/2022/10/05/audio_4f913d5a33.mp3?filename=tap-notification-117766.mp3");
        vibrate(25);
      },
      triggerNeutralFeedback: () => {
        vibrate(10);
      },
    }),
    [state]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
};

"use client";

import { LessonsScreen } from "@/components/screens/LessonsScreen";
import { AppStateProvider } from "@/components/providers/AppStateProvider";
import { BottomNav } from "@/components/navigation/BottomNav";

export default function HomePage() {
  return (
    <AppStateProvider>
      <div className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col bg-gradient-to-b from-white via-white to-teal-500/10 pb-28">
        <main className="flex-1 px-4 pb-10 pt-6 sm:px-8">
          <LessonsScreen />
        </main>
        <BottomNav />
      </div>
    </AppStateProvider>
  );
}

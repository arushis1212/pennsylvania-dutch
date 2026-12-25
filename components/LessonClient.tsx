"use client";

import { useState } from "react";
import { useProgress } from "@/lib/useProgress";
import { getLesson } from "@/lib/content";
import { LessonPlayer } from "@/components/LessonPlayer";
import { Dobbin } from "@/components/Dobbin";

export function LessonClient({ lessonId }: { lessonId: string }) {
  const { state, hydrated, actions } = useProgress();
  const [attempt, setAttempt] = useState(0);
  const lesson = getLesson(lessonId);

  // Wait for saved progress so Hooves and streak are real before play starts.
  if (!lesson || !hydrated) {
    return (
      <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-3 bg-parchment">
        <Dobbin mood="thinking" size={120} />
        <p className="font-display text-xl text-wood-600">Hitching up the buggy…</p>
      </div>
    );
  }

  return (
    <LessonPlayer
      key={attempt}
      lesson={lesson}
      progress={state}
      actions={actions}
      onRestart={() => setAttempt((n) => n + 1)}
    />
  );
}

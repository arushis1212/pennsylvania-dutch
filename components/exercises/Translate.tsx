"use client";

import type { TranslateExercise } from "@/lib/types";

/** Typed-answer translation exercise. Text-only (no audio). */
export function Translate({
  exercise,
  value,
  onChange,
  checked,
  onEnter,
}: {
  exercise: TranslateExercise;
  value: string | null;
  onChange: (v: string) => void;
  checked: boolean;
  onEnter?: () => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <h1 id="translate-prompt" className="font-display text-2xl text-wood-800">{exercise.prompt}</h1>

      <input
        type="text"
        aria-labelledby="translate-prompt"
        autoFocus
        disabled={checked}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
          e.preventDefault(); // or this same keypress would also press Continue
          onEnter?.();
        }}
        placeholder="Type your answer…"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className="w-full rounded-chunky border-4 border-wood-200 bg-white px-5 py-4 font-body text-lg text-wood-800 shadow-pop-sm outline-none focus:border-sky-600 focus-visible:ring-4 focus-visible:ring-sky-200 disabled:bg-cream"
      />
    </div>
  );
}

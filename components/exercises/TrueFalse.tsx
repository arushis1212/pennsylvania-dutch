"use client";

import { useCallback } from "react";
import type { TrueFalseExercise } from "@/lib/types";
import { useNumberKeys } from "@/lib/useNumberKeys";
import { answerCard, answerState } from "@/components/ui";

const CHOICES = [
  { deitsch: "Waahr", english: "True", value: "true" },
  { deitsch: "Falsch", english: "False", value: "false" },
] as const;

/** A short statement, judged True or False. */
export function TrueFalse({
  exercise,
  value,
  onChange,
  checked,
}: {
  exercise: TrueFalseExercise;
  value: string | null;
  onChange: (v: string) => void;
  checked: boolean;
}) {
  const pick = useCallback((i: number) => onChange(CHOICES[i].value), [onChange]);
  useNumberKeys(CHOICES.length, pick, !checked);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-2xl text-wood-800">{exercise.prompt}</h1>
      <p className="rounded-chunky border-4 border-wood-200 bg-white px-6 py-6 text-center font-display text-2xl text-wood-800 shadow-pop-sm">
        {exercise.statement}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {CHOICES.map((c) => (
          <button
            key={c.value}
            type="button"
            disabled={checked}
            aria-pressed={value === c.value}
            onClick={() => onChange(c.value)}
            className={answerCard(answerState(value === c.value, c.value === String(exercise.answer), checked), "text-center")}
          >
            <span lang="pdc" className="font-display text-xl">{c.deitsch}</span>
            <span className="block text-sm font-normal text-wood-600">{c.english}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

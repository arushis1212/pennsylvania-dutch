"use client";

import { useMemo } from "react";
import type { MultipleChoiceExercise } from "@/lib/types";
import { shuffle } from "@/lib/shuffle";
import { ChoiceGrid } from "@/components/exercises/ChoiceGrid";

/** Controlled multiple-choice exercise. Options are shuffled so position never gives the answer away. */
export function MultipleChoice({
  exercise,
  ...choice
}: {
  exercise: MultipleChoiceExercise;
  value: string | null;
  onChange: (v: string) => void;
  checked: boolean;
}) {
  const options = useMemo(() => shuffle(exercise.options), [exercise]);
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-display text-2xl text-wood-800">{exercise.prompt}</h1>
      <ChoiceGrid options={options} answer={exercise.answer} {...choice} />
    </div>
  );
}

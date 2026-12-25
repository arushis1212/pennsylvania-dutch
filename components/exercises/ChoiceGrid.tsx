"use client";

import { useCallback } from "react";
import { phoneticFor } from "@/lib/content";
import { useNumberKeys } from "@/lib/useNumberKeys";
import { answerCard, answerState } from "@/components/ui";

/** A set of answer buttons, also answerable with the number keys. */
export function ChoiceGrid({
  options,
  answer,
  value,
  onChange,
  checked,
}: {
  options: string[];
  answer: string;
  value: string | null;
  onChange: (v: string) => void;
  checked: boolean;
}) {
  const pick = useCallback((i: number) => onChange(options[i]), [onChange, options]);
  useNumberKeys(options.length, pick, !checked);

  // Some English meanings spell a Deitsch word ("hand", "is"), so only show
  // pronunciation when the option set as a whole is Deitsch.
  const isDeitsch = options.filter((o) => phoneticFor(o)).length > options.length / 2;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          disabled={checked}
          aria-pressed={value === opt}
          onClick={() => onChange(opt)}
          className={answerCard(answerState(value === opt, opt === answer, checked), "text-left")}
        >
          <span lang={isDeitsch ? "pdc" : undefined}>{opt}</span>
          {isDeitsch && phoneticFor(opt) && (
            <span className="mt-0.5 block text-sm font-normal text-wood-600">{phoneticFor(opt)}</span>
          )}
        </button>
      ))}
    </div>
  );
}

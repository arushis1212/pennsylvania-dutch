/**
 * Example sentences for the reference pages, harvested from the lessons
 * themselves so a sentence is only ever written (and corrected) in one place.
 */

import type { Lesson } from "./types";
import { LESSONS } from "./content";
import { normalize } from "./answerCheck";

export interface ExamplePhrase {
  deitsch: string;
  english: string;
  unit: string;
}

const MIN_WORDS = 2;

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const quoted = (s: string) => s.match(/"(.+)"/)?.[1];
const trimEnd = (s: string) => s.replace(/[.!?]+$/, "");

/** Skip multi-part prompts like "Hello, goodbye" whose token list loses its punctuation. */
const isSinglePhrase = (english: string) => !/[,.!?]\s/.test(english);

/** A sentence takes the punctuation of its English side; a phrase takes none. */
function punctuate(deitsch: string, english: string): string {
  const end = english.match(/[.!?]$/)?.[0] ?? "";
  return trimEnd(deitsch) + end;
}

function phrasesFrom(lesson: Lesson): ExamplePhrase[] {
  return lesson.exercises.flatMap((ex) => {
    if (ex.type !== "word_bank") return [];
    const english = quoted(ex.prompt);
    if (!english || ex.answer.length < MIN_WORDS || !isSinglePhrase(english)) return [];
    const isSentence = /[.!?]$/.test(english);
    const deitsch = punctuate(ex.answer.join(" "), english);
    return [
      {
        deitsch: isSentence ? capitalize(deitsch) : deitsch,
        english: isSentence ? capitalize(english) : english,
        unit: lesson.unit,
      },
    ];
  });
}

/** Unique phrases across the course, optionally limited to one unit. */
export function examplePhrases(unitId?: string): ExamplePhrase[] {
  const seen = new Set<string>();
  return LESSONS.filter((l) => !unitId || l.unit === unitId)
    .flatMap(phrasesFrom)
    .filter((p) => {
      const key = normalize(p.deitsch);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

"use client";

import { useDeferredValue, useState } from "react";
import type { VocabEntry } from "@/lib/types";
import { normalize } from "@/lib/answerCheck";
import { WordTable } from "@/components/WordTable";

export function DictionarySearch({ words }: { words: VocabEntry[] }) {
  const [query, setQuery] = useState("");
  const needle = normalize(useDeferredValue(query));
  const matches = needle
    ? words.filter((v) => [v.deitsh, v.english, v.plural ?? ""].some((s) => normalize(s).includes(needle)))
    : words;

  return (
    <div className="mt-6 space-y-3">
      <label className="block font-display text-lg text-wood-800" htmlFor="word-search">
        Search in either language
      </label>
      <input
        id="word-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="horse, Gaul, thank you…"
        autoComplete="off"
        className="w-full rounded-chunky border-4 border-wood-300 bg-white px-5 py-3 text-lg placeholder:text-wood-600"
      />
      <p role="status" className="text-sm text-wood-600">
        {matches.length === 0
          ? "No match. We only list words from the course; padutchdictionary.com has thousands more."
          : `${matches.length} ${matches.length === 1 ? "word" : "words"}`}
      </p>
      {matches.length > 0 && <WordTable words={matches} caption="Pennsylvania Dutch to English dictionary" />}
    </div>
  );
}

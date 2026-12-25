"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { UNITS } from "@/content/units";
import { VOCAB, vocabIdsForUnit } from "@/lib/content";
import type { VocabEntry } from "@/lib/types";
import { useProgress } from "@/lib/useProgress";
import { useFocusFallback } from "@/lib/useFocusFallback";
import { judgeTyped } from "@/lib/grade";
import { buildReviewSession, MIN_POOL_SIZE, type ReviewQuestion } from "@/lib/review";
import { buildPracticeDeck, deitschAnswersFor, type PracticeDirection } from "@/lib/practice";
import { ChoiceGrid } from "@/components/exercises/ChoiceGrid";
import { Dobbin } from "@/components/Dobbin";
import { button } from "@/components/ui";

const MY_WORDS = "mine";
const ALL_WORDS = "all";

function poolFor(source: string, isKnown: (v: VocabEntry) => boolean): VocabEntry[] {
  if (source === MY_WORDS) return VOCAB.filter(isKnown);
  if (source === ALL_WORDS) return VOCAB;
  const ids = new Set(vocabIdsForUnit(source));
  return VOCAB.filter((v) => ids.has(v.id));
}

interface Session {
  id: number;
  direction: PracticeDirection;
  deck: VocabEntry[];
  questions: ReviewQuestion[];
}

export function PracticeClient() {
  const { state, hydrated, actions } = useProgress();
  const [source, setSource] = useState(UNITS[0].id);
  const [direction, setDirection] = useState<PracticeDirection>("recognize");
  const [session, setSession] = useState<Session | null>(null);

  // Word-list pages link here with ?unit=…
  useEffect(() => {
    const unit = new URLSearchParams(window.location.search).get("unit");
    if (UNITS.some((u) => u.id === unit)) setSource(unit!);
  }, []);

  const pool = poolFor(source, (v) => Boolean(state.cards[v.id]));

  function start() {
    const deck = buildPracticeDeck(pool, state.cards);
    const questions = buildReviewSession(deck.map((v) => v.id), pool.length >= MIN_POOL_SIZE ? pool : VOCAB);
    setSession((prev) => ({ id: (prev?.id ?? 0) + 1, direction, deck, questions }));
  }

  if (session) {
    return (
      <PracticeRun
        key={session.id}
        session={session}
        onResult={actions.recordVocab}
        onAgain={start}
        onExit={() => setSession(null)}
      />
    );
  }

  return (
    <div className="mt-6 space-y-6 rounded-chunky border-4 border-wheat-500 bg-wheat-50 p-5 shadow-pop-sm">
      <div>
        <label htmlFor="practice-source" className="font-display text-lg text-wood-800">Which words?</label>
        <select
          id="practice-source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="mt-1 block w-full rounded-chunky border-4 border-wood-300 bg-white px-4 py-3 text-lg"
        >
          <option value={MY_WORDS}>Words I&apos;ve met</option>
          <option value={ALL_WORDS}>Everything</option>
          {UNITS.map((u) => <option key={u.id} value={u.id}>{u.title}</option>)}
        </select>
      </div>

      <fieldset>
        <legend className="font-display text-lg text-wood-800">Which way?</legend>
        <div className="mt-1 grid gap-3 sm:grid-cols-2">
          <DirectionOption
            title="Recognize"
            detail="See the Deitsch, pick the English"
            checked={direction === "recognize"}
            onSelect={() => setDirection("recognize")}
          />
          <DirectionOption
            title="Recall"
            detail="See the English, type the Deitsch. Harder, and it sticks better"
            checked={direction === "produce"}
            onSelect={() => setDirection("produce")}
          />
        </div>
      </fieldset>

      <button type="button" disabled={!hydrated || pool.length === 0} onClick={start} className={button("sky")}>
        Start practicing
      </button>
      {hydrated && pool.length === 0 && (
        <p>
          You haven&apos;t met any words yet. Pick a unit above, or{" "}
          <Link href="/" className="font-bold text-sky-700 underline">start with a lesson</Link>.
        </p>
      )}
    </div>
  );
}

function DirectionOption({ title, detail, checked, onSelect }: {
  title: string;
  detail: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <label
      className={`cursor-pointer rounded-chunky border-4 px-4 py-3 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sky-300 ${
        checked ? "border-sky-600 bg-sky-100" : "border-wood-200 bg-white"
      }`}
    >
      <input type="radio" name="direction" checked={checked} onChange={onSelect} className="sr-only" />
      <span className="block font-display text-lg text-wood-800">{title}</span>
      <span className="block text-sm text-wood-700">{detail}</span>
    </label>
  );
}

function PracticeRun({ session, onResult, onAgain, onExit }: {
  session: Session;
  onResult: (vocabId: string, correct: boolean) => void;
  onAgain: () => void;
  onExit: () => void;
}) {
  const { deck, questions, direction } = session;
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<"right" | "close" | "wrong" | null>(null);
  const [missed, setMissed] = useState<VocabEntry[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  useFocusFallback(stage, index);

  if (index >= deck.length) {
    return <PracticeSummary total={deck.length} missed={missed} onAgain={onAgain} onExit={onExit} />;
  }

  const word = deck[index];
  const question = questions[index];

  function settle(outcome: "right" | "close" | "wrong") {
    setResult(outcome);
    onResult(word.id, outcome !== "wrong");
    if (outcome === "wrong") setMissed((m) => [...m, word]);
  }

  function choose(option: string) {
    if (result) return;
    setValue(option);
    settle(option === question.answer ? "right" : "wrong");
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (result || !value.trim()) return;
    const verdict = judgeTyped(value, word.deitsh, deitschAnswersFor(word, VOCAB));
    settle(verdict === "exact" ? "right" : verdict);
  }

  function next() {
    setIndex((i) => i + 1);
    setValue("");
    setResult(null);
  }

  return (
    <div className="mt-6 space-y-5">
      <div className="flex items-center justify-between text-sm text-wood-700">
        <p>Word {index + 1} of {deck.length}</p>
        <button type="button" onClick={onExit} className="font-bold text-sky-700 underline">Change words</button>
      </div>

      <div ref={stage} tabIndex={-1} className="rounded-chunky border-4 border-wood-200 bg-white px-6 py-5 text-center shadow-pop-sm">
        {direction === "recognize" ? (
          <>
            <p className="text-sm text-wood-600">What does this mean?</p>
            <p lang="pdc" className="break-words font-display text-3xl text-wood-900">{word.deitsh}</p>
            <p className="text-wood-600">{word.phonetic}</p>
          </>
        ) : (
          <>
            <p id="recall-prompt" className="text-sm text-wood-600">How do you say this in Deitsch?</p>
            <p id="recall-word" className="break-words font-display text-3xl text-wood-900">{word.english}</p>
          </>
        )}
      </div>

      {direction === "recognize" ? (
        <ChoiceGrid key={word.id} options={question.options} answer={question.answer} value={value || null} onChange={choose} checked={result !== null} />
      ) : (
        <form key={word.id} onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
          <input
            autoFocus
            lang="pdc"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={result !== null}
            aria-labelledby="recall-prompt recall-word"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 rounded-chunky border-4 border-wood-300 bg-white px-5 py-3 text-lg disabled:bg-cream"
          />
          {result === null && (
            <>
              <button type="submit" disabled={!value.trim()} className={button("sky")}>Check</button>
              <button type="button" onClick={() => settle("wrong")} className={button("plain")}>Show me</button>
            </>
          )}
        </form>
      )}

      <div role="status" className="min-h-[5rem]">
        {result && (
          <div className="flex flex-wrap items-center gap-4">
            <p className="flex-1 text-lg">
              {result === "right" && "Ya! "}
              {result === "close" && "Close enough! It's usually spelled: "}
              {result === "wrong" && "Not this time. "}
              <span lang="pdc" className="font-bold">{word.deitsh}</span> ({word.phonetic}) means {word.english}.
            </p>
            <button type="button" autoFocus onClick={next} className={button(result === "wrong" ? "barn" : "wheat")}>
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function PracticeSummary({ total, missed, onAgain, onExit }: {
  total: number;
  missed: VocabEntry[];
  onAgain: () => void;
  onExit: () => void;
}) {
  return (
    <div className="mt-8 flex flex-col items-center gap-4 text-center">
      <Dobbin mood={missed.length === 0 ? "streak" : "complete"} size={140} />
      <h2 className="font-display text-3xl text-wood-900">{total - missed.length} of {total} right</h2>
      {missed.length > 0 && (
        <div>
          <p>Worth another look:</p>
          <ul className="mt-1">
            {missed.map((v) => (
              <li key={v.id}><span lang="pdc" className="font-bold">{v.deitsh}</span>: {v.english}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" autoFocus onClick={onAgain} className={button("wheat")}>Go again</button>
        <button type="button" onClick={onExit} className={button("plain")}>Change words</button>
      </div>
    </div>
  );
}

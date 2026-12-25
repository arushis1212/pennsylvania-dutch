"use client";

import { useState, type ChangeEvent } from "react";
import { LESSONS, VOCAB } from "@/lib/content";
import { useProgress } from "@/lib/useProgress";
import { dayKey, displayStreak } from "@/lib/streak";
import type { Pace } from "@/lib/progress";
import { HexSign } from "@/components/Motifs";
import { Section } from "@/components/ArticlePage";
import { button } from "@/components/ui";

/** Box 3+ means remembered across at least a day or two of spaced review. */
const KNOWN_WELL_BOX = 3;

const PACES: { id: Pace; title: string; detail: string }[] = [
  {
    id: "steady",
    title: "Steady trot",
    detail: "Units open as you learn, and mistakes cost Hooves that grow back. Good for a daily habit.",
  },
  {
    id: "open",
    title: "Barn doors open",
    detail: "Every unit is open and mistakes cost nothing. Good for serious study.",
  },
];

export function ProgressClient() {
  const { state, hydrated, actions } = useProgress();
  const [notice, setNotice] = useState("");
  const [confirmingReset, setConfirmingReset] = useState(false);

  const cards = Object.values(state.cards);
  const bestStreak = Math.max(state.streak.best, displayStreak(state.streak));
  const stats = [
    { label: "Lessons done", value: `${state.completedLessons.length} / ${LESSONS.length}` },
    { label: "Words met", value: `${cards.length} / ${VOCAB.length}` },
    { label: "Known well", value: cards.filter((c) => c.box >= KNOWN_WELL_BOX).length },
    { label: "Best streak", value: `${bestStreak} ${bestStreak === 1 ? "day" : "days"}` },
  ];

  function download() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `deitschlingo-progress-${dayKey(Date.now())}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice("Backup downloaded.");
  }

  async function restore(e: ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const restored = actions.importProgress(await file.text());
      setNotice(restored ? "Progress restored." : "That file isn't a DeitschLingo backup. Nothing was changed.");
    } catch {
      setNotice("That file couldn't be read. Nothing was changed.");
    }
    input.value = ""; // let the same file be chosen again
  }

  function reset() {
    actions.reset();
    setConfirmingReset(false);
    setNotice("Progress erased. Fresh start!");
  }

  return (
    <div aria-busy={!hydrated}>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse rounded-chunky border-4 border-wood-200 bg-white px-4 py-3 text-center">
            <dt className="text-sm text-wood-600">{s.label}</dt>
            <dd className="font-display text-xl text-wood-900">{hydrated ? s.value : "…"}</dd>
          </div>
        ))}
      </dl>

      <Section title="Your pace">
        <div role="radiogroup" aria-label="Pace" className="grid gap-3 sm:grid-cols-2">
          {PACES.map((p) => (
            <label
              key={p.id}
              className={`cursor-pointer rounded-chunky border-4 px-4 py-3 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-sky-300 ${
                state.pace === p.id ? "border-sky-600 bg-sky-100" : "border-wood-200 bg-white"
              }`}
            >
              <input
                type="radio"
                name="pace"
                disabled={!hydrated}
                checked={state.pace === p.id}
                onChange={() => actions.setPace(p.id)}
                className="sr-only"
              />
              <span className="block font-display text-lg text-wood-900">{p.title}</span>
              <span className="block text-sm text-wood-700">{p.detail}</span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Your hex signs">
        {state.hexCollection.length === 0 ? (
          <p>Finish a Daily Hex and it will hang here.</p>
        ) : (
          <ul className="flex flex-wrap gap-4">
            {state.hexCollection.map((h) => (
              <li key={h.day} className="text-center text-sm text-wood-700">
                <HexSign segments={Math.max(3, h.segments)} size={72} />
                {h.day}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section title="Back up or move your progress">
        <p>Progress lives in this browser only. Download a backup to keep it safe or carry it to another device.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" disabled={!hydrated} onClick={download} className={button("sky")}>Download backup</button>
          <label className={button("plain", "cursor-pointer focus-within:ring-4 focus-within:ring-sky-300")}>
            Restore a backup
            <input type="file" accept="application/json,.json" disabled={!hydrated} onChange={restore} className="sr-only" />
          </label>
        </div>
        <p role="status" className="min-h-[1.5rem] font-bold text-wood-800">{notice}</p>
      </Section>

      <Section title="Start over">
        {confirmingReset ? (
          <div className="flex flex-wrap items-center gap-3">
            <p>Erase all progress in this browser? This can&apos;t be undone.</p>
            <button type="button" onClick={reset} className={button("barn")}>Erase everything</button>
            <button type="button" autoFocus onClick={() => setConfirmingReset(false)} className={button("plain")}>Keep it</button>
          </div>
        ) : (
          <button type="button" disabled={!hydrated} onClick={() => setConfirmingReset(true)} className={button("plain")}>
            Erase my progress
          </button>
        )}
      </Section>
    </div>
  );
}

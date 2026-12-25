import { describe, it, expect } from "vitest";
import { buildPracticeDeck, deitschAnswersFor } from "../practice";
import { examplePhrases } from "../examples";
import { VOCAB } from "../content";
import { judgeTyped } from "../grade";
import { UNITS } from "@/content/units";

const card = (vocabId: string, box: number) => ({ vocabId, box, dueAt: 0, seen: 3, correct: 3 });

describe("practice deck", () => {
  it("prefers unseen and weak words over strong ones", () => {
    const pool = VOCAB.slice(0, 4);
    const cards = { [pool[0].id]: card(pool[0].id, 5), [pool[1].id]: card(pool[1].id, 0) };
    const deck = buildPracticeDeck(pool, cards, 3).map((v) => v.id);
    expect(deck).not.toContain(pool[0].id);
    expect(deck).toHaveLength(3);
  });

  it("accepts synonyms when producing Deitsch", () => {
    const a = { id: "a", deitsh: "zamme", english: "together", phonetic: "x" };
    const b = { id: "b", deitsh: "mitnanner", english: "Together", phonetic: "x" };
    expect(deitschAnswersFor(a, [a, b])).toEqual(["zamme", "mitnanner"]);
  });
});

describe("nouns typed with an article", () => {
  const horse = VOCAB.find((v) => v.id === "fa-gaul")!;
  const judge = (typed: string) => judgeTyped(typed, horse.deitsh, deitschAnswersFor(horse, VOCAB));

  it("accepts the right article and rejects the wrong one", () => {
    expect(judge("Gaul")).toBe("exact");
    expect(judge("der Gaul")).toBe("exact");
    expect(judge("die Gaul")).toBe("wrong");
  });
});

describe("example phrases", () => {
  it("finds unique phrases for every unit", () => {
    for (const unit of UNITS) {
      const phrases = examplePhrases(unit.id);
      expect(phrases.length, unit.id).toBeGreaterThan(2);
      expect(new Set(phrases.map((p) => p.deitsch)).size).toBe(phrases.length);
    }
  });
});

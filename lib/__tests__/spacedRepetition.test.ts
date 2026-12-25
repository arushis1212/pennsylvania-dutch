import { describe, it, expect } from "vitest";
import { newCard, reviewCard, dueCards, MAX_BOX } from "../spacedRepetition";

const T0 = 1_000_000_000_000;

describe("spaced repetition", () => {
  it("new cards are due immediately", () => {
    const c = newCard("hallo", T0);
    expect(c.box).toBe(0);
    expect(c.dueAt).toBe(T0);
  });

  it("correct answers promote the box and push due date out", () => {
    const c = reviewCard(newCard("hallo", T0), true, T0);
    expect(c.box).toBe(1);
    expect(c.dueAt).toBeGreaterThan(T0);
    expect(c.correct).toBe(1);
    expect(c.seen).toBe(1);
  });

  it("wrong answers demote to box 0 (resurface soon)", () => {
    let c = reviewCard(newCard("hallo", T0), true, T0);
    c = reviewCard(c, true, T0);
    c = reviewCard(c, false, T0);
    expect(c.box).toBe(0);
    expect(c.dueAt).toBe(T0);
  });

  it("box never exceeds MAX_BOX", () => {
    let c = newCard("hallo", T0);
    for (let i = 0; i < 20; i++) c = reviewCard(c, true, c.dueAt);
    expect(c.box).toBe(MAX_BOX);
  });

  it("cramming doesn't count: repeats before the due date never promote or postpone", () => {
    const first = reviewCard(newCard("hallo", T0), true, T0);
    const crammed = reviewCard(reviewCard(first, true, T0 + 1000), true, T0 + 2000);
    expect(crammed.box).toBe(first.box);
    expect(crammed.dueAt).toBe(first.dueAt);
    expect(crammed.correct).toBe(3); // accuracy still counts every answer
  });

  it("dueCards returns weakest-first, only due ones", () => {
    const strong = reviewCard(newCard("a", T0), true, T0); // due in future
    const weak = newCard("b", T0); // due now
    const due = dueCards([strong, weak], T0);
    expect(due.map((c) => c.vocabId)).toEqual(["b"]);
  });
});

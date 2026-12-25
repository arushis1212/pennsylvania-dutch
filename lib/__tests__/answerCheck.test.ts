import { describe, it, expect } from "vitest";
import { checkText, isOneEditApart, judgeText, normalize } from "../answerCheck";
import { judgeTyped } from "../grade";

describe("normalize", () => {
  it("ignores the curly apostrophes phones insert", () => {
    expect(normalize("That’s my house!")).toBe(normalize("that's my house"));
  });
});

describe("judgeText", () => {
  it("accepts attested alternate spellings as exact", () => {
    expect(checkText("Ja", "Ya")).toBe(true);
    expect(checkText("wie viel", "wieviel")).toBe(true);
    expect(checkText("Es iss kalt", "Es is kalt")).toBe(true);
    expect(checkText("Mariye esse", "Mariye-esse")).toBe(true);
  });

  it("treats a one-letter slip as close, not wrong", () => {
    expect(judgeText("Schweshder", "Schweschder")).toBe("close");
    expect(judgeText("Schewschder", "Schweschder")).toBe("close");
  });

  it("does not forgive slips in short words", () => {
    expect(judgeText("Kuch", "Kuh")).toBe("wrong");
  });

  it("rejects empty and unrelated answers", () => {
    expect(judgeText("  ", "Ya")).toBe("wrong");
    expect(judgeText("Gaul", "Schweschder")).toBe("wrong");
  });
});

describe("judgeTyped", () => {
  it("never mistakes one taught word for a typo of another", () => {
    expect(judgeTyped("horse", "house")).toBe("wrong");
    expect(judgeTyped("my horse", "my house")).toBe("wrong");
    for (const [typed, answer] of [
      ["three houses", "three horses"],
      ["three crows", "three cows"],
      ["we do", "we go"],
      ["my bar", "my barn"],
      ["that is my bad", "that is my bed"],
    ]) {
      expect(judgeTyped(typed, answer), typed).toBe("wrong");
    }
  });

  it("still forgives a slip in a longer word of a phrase", () => {
    expect(judgeTyped("my grandmothr", "my grandmother")).toBe("close");
    expect(judgeTyped("goodmorning", "Good morning")).toBe("close");
  });
});

describe("isOneEditApart", () => {
  it("covers insert, delete, substitute and swap", () => {
    expect(isOneEditApart("brot", "broot")).toBe(true);
    expect(isOneEditApart("broot", "brot")).toBe(true);
    expect(isOneEditApart("brot", "brod")).toBe(true);
    expect(isOneEditApart("brot", "bort")).toBe(true);
    expect(isOneEditApart("brot", "brot")).toBe(false);
    expect(isOneEditApart("brot", "bred")).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { LESSONS, VOCAB } from "@/lib/content";
import { UNITS } from "@/content/units";
import { normalize } from "@/lib/answerCheck";
import { gradeExercise, isAnswerReady, type AnswerValue } from "@/lib/grade";
import type { Exercise } from "@/lib/types";

/** Misspellings, German-isms and wrong words corrected against the cited dictionaries. */
const RETIRED = [
  "Gäul", "Zau", "Gees", "fiddere", "groß", "Frühschtick", "trinke", "Kees", "Honich", "hätt",
  "Frühyaahr", "Harebscht", "blanze", "Iis", "kelter", "Maarik", "Karreb", "Preis", "Frucht",
  "Kaerz", "Kraut", "besuche", "Kaerrich", "teile", "Werkzeig", "Saag", "Ledder", "schtarrick",
  "Kraft", "meed", "Vetter", "Schtupp",
];

const where = (lessonId: string, i: number) => `${lessonId}#${i}`;
const steps = LESSONS.flatMap((l) => l.exercises.map((ex, i) => ({ ex, at: where(l.lesson_id, i) })));

/** The answer a perfect learner would give. */
function perfectAnswer(ex: Exercise): AnswerValue {
  if (ex.type === "introduce") return "";
  if (ex.type === "matching") return ex.pairs.map((p) => p.deitsh);
  if (ex.type === "true_false") return String(ex.answer);
  return ex.answer;
}

describe("content integrity", () => {
  it("accepts the right answer to every question, so every lesson can be finished", () => {
    const stuck = steps.filter(({ ex }) => !isAnswerReady(ex, perfectAnswer(ex)) || !gradeExercise(ex, perfectAnswer(ex)));
    expect(stuck.map((s) => s.at)).toEqual([]);
  });

  it("gives every multiple-choice question one reachable answer and no duplicate options", () => {
    const bad = steps.filter(
      ({ ex }) =>
        ex.type === "multiple_choice" &&
        (!ex.options.includes(ex.answer) || new Set(ex.options.map(normalize)).size !== ex.options.length),
    );
    expect(bad.map((b) => b.at)).toEqual([]);
  });

  it("can build every word-bank answer from its bank", () => {
    const bad = steps.filter(({ ex }) => {
      if (ex.type !== "word_bank") return false;
      const pool = [...ex.bank];
      return !ex.answer.every((tok) => {
        const at = pool.indexOf(tok);
        if (at >= 0) pool.splice(at, 1);
        return at >= 0;
      });
    });
    expect(bad.map((b) => b.at)).toEqual([]);
  });

  it("never offers two identical tiles on either side of a matching exercise", () => {
    const bad = steps.filter(({ ex }) => {
      if (ex.type !== "matching") return false;
      const unique = (xs: string[]) => new Set(xs).size === xs.length;
      return !unique(ex.pairs.map((p) => p.deitsh)) || !unique(ex.pairs.map((p) => p.english));
    });
    expect(bad.map((b) => b.at)).toEqual([]);
  });

  it("keeps matching pairs in step with the vocab list", () => {
    const meanings = new Map<string, string[]>();
    for (const v of VOCAB) meanings.set(v.deitsh, [...(meanings.get(v.deitsh) ?? []), v.english]);
    const drift = steps.flatMap(({ ex, at }) =>
      ex.type !== "matching"
        ? []
        : ex.pairs
            .filter((p) => meanings.has(p.deitsh) && !meanings.get(p.deitsh)!.some((m) => normalize(m) === normalize(p.english)))
            .map((p) => `${at}: ${p.deitsh} = ${p.english}`),
    );
    expect(drift).toEqual([]);
  });

  it("mixes true and false statements so 'always True' is not a strategy", () => {
    const tf = steps.flatMap(({ ex }) => (ex.type === "true_false" ? [ex.answer] : []));
    const falseShare = tf.filter((a) => !a).length / tf.length;
    expect(falseShare).toBeGreaterThan(0.3);
    expect(falseShare).toBeLessThan(0.7);
  });

  it("contains no retired spellings", () => {
    const pattern = new RegExp(`(?<![\\p{L}-])(${RETIRED.join("|")})(?![\\p{L}])`, "u");
    const hits = LESSONS.flatMap((l) => {
      const m = JSON.stringify({ ...l, exercises: l.exercises.map((ex) => ({ ...ex, vocab: undefined })) }).match(pattern);
      return m ? [`${l.lesson_id}: ${m[1]}`] : [];
    });
    expect(hits).toEqual([]);
    expect(VOCAB.filter((v) => pattern.test(v.deitsh)).map((v) => v.id)).toEqual([]);
  });

  it("uses only spellings native to Deitsch orthography (no ä/ö/ü/ß)", () => {
    expect(VOCAB.filter((v) => /[äöüß]/i.test(v.deitsh)).map((v) => v.deitsh)).toEqual([]);
  });

  it("lists every lesson in exactly one unit, in path order", () => {
    expect(UNITS.flatMap((u) => u.lessonIds)).toEqual(LESSONS.map((l) => l.lesson_id));
  });
});

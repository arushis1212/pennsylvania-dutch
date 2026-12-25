/**
 * Answer normalization + checking, shared across exercise types.
 *
 * Deitsch has no single standardized orthography, so typed answers are forgiving:
 * case, punctuation and spacing never matter, well-attested alternate spellings
 * count as correct, and a one-letter slip is reported as "close" (accepted, with
 * the usual spelling shown) unless it spells a different word we teach.
 */

export type TextVerdict = "exact" | "close" | "wrong";

/** Alternate spellings found in the cited dictionaries → the spelling we teach. */
const SPELLING_VARIANTS: Record<string, string> = {
  iss: "is",
  ja: "ya",
  denki: "danki",
  gern: "gaern",
  hätt: "hett",
  hedd: "hett",
  "wie viel": "wieviel",
  zeh: "zehe",
  sechs: "sex",
  zwelfe: "zwelf",
  mundaag: "muundaag",
  moondaag: "muundaag",
  gude: "guder",
  aerwet: "arwet",
  aent: "aendi",
  wagge: "waage",
  trinke: "drinke",
  kees: "kaes",
  "mariye esse": "mariyeesse",
  grumbeere: "grumbiere",
  ebbes: "eppes",
  karb: "kareb",
  karich: "kaerich",
  waxe: "wachse",
  dollar: "daaler",
  willkumme: "willkumm",
  menanner: "mitnanner",
};

const VARIANT_PATTERN = new RegExp(
  `(?<!\\p{L})(${Object.keys(SPELLING_VARIANTS).join("|")})(?!\\p{L})`,
  "gu",
);

/** Shorter words have too many one-letter neighbours to guess at. */
const MIN_LENGTH_FOR_TYPO = 5;

export function normalize(input: string): string {
  return input
    .normalize("NFC")
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:'"()‘’“”-]/g, "")
    .replace(/\s+/g, " ");
}

function canonical(input: string): string {
  return normalize(input).replace(VARIANT_PATTERN, (word) => SPELLING_VARIANTS[word]);
}

/** True when a and b differ by one insertion, deletion, substitution or adjacent swap. */
export function isOneEditApart(a: string, b: string): boolean {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const restA = a.slice(i);
  const restB = b.slice(i);
  if (restA.slice(1) === restB.slice(1)) return true;
  if (restA.slice(1) === restB || restA === restB.slice(1)) return true;
  return restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2);
}

/**
 * Judge typed text. `knownWords` holds normalized words the app teaches, so
 * "horse" is never waved through as a typo for "house".
 */
export function judgeText(
  input: string,
  answer: string,
  accepted: string[] = [],
  knownWords: ReadonlySet<string> = new Set(),
): TextVerdict {
  const typed = canonical(input);
  if (typed.length === 0) return "wrong";

  const targets = [answer, ...accepted].map(canonical);
  if (targets.includes(typed)) return "exact";
  if (knownWords.has(typed)) return "wrong";

  return targets.some((t) => isForgivableSlip(typed, t, knownWords)) ? "close" : "wrong";
}

/** One slip, in a word long enough that the slip can't be a different word. */
function isForgivableSlip(typed: string, target: string, knownWords: ReadonlySet<string>): boolean {
  if (!isOneEditApart(typed, target)) return false;
  const typedWords = typed.split(" ");
  const targetWords = target.split(" ");
  if (typedWords.length !== targetWords.length) return true; // only a space is missing or extra
  const at = targetWords.findIndex((w, i) => w !== typedWords[i]);
  return targetWords[at].length >= MIN_LENGTH_FOR_TYPO && !knownWords.has(typedWords[at]);
}

/** True if `input` matches `answer` or any accepted variant exactly. */
export function checkText(input: string, answer: string, accepted: string[] = []): boolean {
  return judgeText(input, answer, accepted) === "exact";
}

/** Word-bank equality: token sequences match after normalization. */
export function checkTokens(input: string[], answer: string[]): boolean {
  if (input.length !== answer.length) return false;
  return input.every((tok, i) => normalize(tok) === normalize(answer[i]));
}

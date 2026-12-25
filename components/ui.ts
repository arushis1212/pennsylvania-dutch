/** Shared class recipes, so buttons and cards look the same everywhere. */

const BUTTON_BASE =
  "inline-block rounded-chunky border-4 px-6 py-3 text-center font-display text-lg shadow-pop transition active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:border-wood-300 disabled:bg-wood-200 disabled:text-wood-600 disabled:shadow-none";

const BUTTON_TONES = {
  wheat: "border-wheat-600 bg-wheat-400 text-wood-900 hover:bg-wheat-300",
  sky: "border-sky-800 bg-sky-600 text-white hover:bg-sky-700",
  barn: "border-barn-700 bg-barn-500 text-white hover:bg-barn-600",
  wood: "border-wood-800 bg-wood-600 text-white hover:bg-wood-700",
  plain: "border-wood-300 bg-white text-wood-800 hover:border-sky-500",
} as const;

export const button = (tone: keyof typeof BUTTON_TONES, extra = "") =>
  `${BUTTON_BASE} ${BUTTON_TONES[tone]} ${extra}`;

export type AnswerState = "idle" | "selected" | "right" | "wrong" | "reveal";

const ANSWER_TONES: Record<AnswerState, string> = {
  idle: "border-wood-200 bg-white hover:border-sky-400 hover:bg-sky-50",
  selected: "border-sky-600 bg-sky-100",
  right: "border-wheat-600 bg-wheat-100",
  wrong: "border-barn-500 bg-barn-100",
  reveal: "border-wheat-600 bg-wheat-50",
};

/** Visual state of one choice in a pick-an-answer question. */
export function answerState(selected: boolean, isAnswer: boolean, checked: boolean): AnswerState {
  if (!checked) return selected ? "selected" : "idle";
  if (selected) return isAnswer ? "right" : "wrong";
  return isAnswer ? "reveal" : "idle";
}

export const answerCard = (state: AnswerState, extra = "") =>
  `rounded-chunky border-4 px-5 py-4 font-body text-lg font-semibold text-wood-800 shadow-pop-sm transition active:translate-y-0.5 disabled:cursor-default ${ANSWER_TONES[state]} ${extra}`;

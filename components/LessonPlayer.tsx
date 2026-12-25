"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Exercise, Lesson } from "@/lib/types";
import { isGradable } from "@/lib/types";
import { AnswerValue, gradeExercise, isAnswerReady, correctAnswerText, judgeTyped } from "@/lib/grade";
import { ProgressState } from "@/lib/progress";
import { displayStreak } from "@/lib/streak";
import { lessonXp, isLessonPassed } from "@/lib/xp";
import { MAX_HOOVES, msUntilNextHoof, formatCountdown } from "@/lib/energy";
import { nextLesson } from "@/lib/unitGate";
import { useFocusFallback } from "@/lib/useFocusFallback";
import { button } from "@/components/ui";
import { Dobbin, DOBBIN_BARKS, DobbinMood } from "@/components/Dobbin";
import { QuiltBand } from "@/components/Motifs";
import { Horseshoe } from "@/components/Horseshoe";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { Translate } from "@/components/exercises/Translate";
import { WordBank } from "@/components/exercises/WordBank";
import { Introduce } from "@/components/exercises/Introduce";
import { Matching } from "@/components/exercises/Matching";
import { TrueFalse } from "@/components/exercises/TrueFalse";
import { phoneticFor } from "@/lib/content";
import type { ProgressActions } from "@/lib/useProgress";

type Phase = "answering" | "checked";

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function LessonPlayer({
  lesson,
  progress,
  actions,
  onRestart,
}: {
  lesson: Lesson;
  progress: ProgressState;
  actions: ProgressActions;
  onRestart: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("answering");
  const [value, setValue] = useState<AnswerValue | null>(null);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [bark, setBark] = useState<string>("");
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  const [lockedOut, setLockedOut] = useState(false);
  const [streakBefore] = useState(() => displayStreak(progress.streak));

  const stepCount = lesson.exercises.length; // includes introduce steps
  const gradableTotal = lesson.exercises.filter(isGradable).length; // scoring basis
  const exercise = lesson.exercises[index];
  const isIntro = exercise.type === "introduce";
  const hooves = progress.energy.hooves;
  const usesHooves = progress.pace === "steady";
  const ready = isAnswerReady(exercise, value);

  const stage = useRef<HTMLElement>(null);
  useFocusFallback(stage, index);

  // Enter checks the answer; Continue then takes focus itself. Other focused
  // controls keep their own Enter, except the choice that is already picked.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const control = e.target instanceof Element ? e.target.closest("a, button, input") : null;
      const ownsEnter = control !== null && control.getAttribute("aria-pressed") !== "true";
      if (e.key !== "Enter" || e.repeat || ownsEnter || isIntro || phase !== "answering" || !ready) return;
      e.preventDefault();
      check();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Guard: no Hooves to even start.
  if (usesHooves && hooves <= 0 && !done && !lockedOut && phase === "answering" && index === 0 && correctCount === 0 && mistakes === 0) {
    return <OutOfHooves progress={progress} />;
  }
  if (lockedOut) return <OutOfHooves progress={progress} />;
  if (done) {
    return (
      <LessonComplete
        lesson={lesson}
        correct={correctCount}
        mistakes={mistakes}
        total={gradableTotal}
        progress={progress}
        streakBefore={streakBefore}
        onRestart={onRestart}
      />
    );
  }

  // Advance to the next step, or finish the lesson. Shared by quiz "Continue"
  // and introduce "Got it!".
  function advance() {
    if (index + 1 >= stepCount) {
      // Only award/complete when the lesson was actually passed.
      const result = { total: gradableTotal, correct: correctCount, mistakes };
      if (isLessonPassed(result)) {
        actions.finishLesson(lesson.lesson_id, result);
      }
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setValue(null);
    setPhase("answering");
    setBark("");
  }

  function check() {
    if (!ready || phase === "checked" || isIntro) return;
    const correct = gradeExercise(exercise, value);
    setLastCorrect(correct);
    setPhase("checked");

    // Feed spaced-repetition for each vocab item this exercise practices.
    for (const vid of exercise.vocab ?? []) actions.recordVocab(vid, correct);

    if (correct) {
      setCorrectCount((c) => c + 1);
      setBark(pick(DOBBIN_BARKS.correct));
    } else {
      setMistakes((m) => m + 1);
      setBark(pick(DOBBIN_BARKS.incorrect));
      actions.mistake(); // deduct a hoof
    }
  }

  // Quiz "Continue" after checking an answer.
  function quizContinue() {
    // If that mistake emptied the stable, force a break - unless the lesson is over anyway.
    if (usesHooves && !lastCorrect && hooves <= 0 && index + 1 < stepCount) {
      setLockedOut(true);
      return;
    }
    advance();
  }

  // Accepted despite a small slip: show the usual spelling.
  const spellingTip =
    phase === "checked" &&
    lastCorrect &&
    exercise.type === "translate" &&
    judgeTyped(String(value), exercise.answer, exercise.acceptedAnswers) === "close"
      ? exercise.answer
      : null;

  const mood: DobbinMood = phase === "checked" ? (lastCorrect ? "correct" : "incorrect") : "idle";

  return (
    <div className="flex min-h-[100dvh] flex-col bg-parchment">
      {/* Progress header */}
      <header className="sticky top-0 z-10 bg-parchment/95 px-4 pt-4 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center gap-4">
          <Link
            href="/"
            aria-label="Leave lesson"
            className="text-2xl text-wood-600 transition hover:text-barn-700"
          >
            ✕
          </Link>
          <div role="progressbar"
            aria-label="Lesson progress"
            aria-valuemin={0}
            aria-valuemax={stepCount}
            aria-valuenow={index}
            className="h-4 flex-1 overflow-hidden rounded-full border-2 border-wood-300 bg-white">
            <div
              className="h-full rounded-full bg-wheat-400 transition-all"
              style={{ width: `${(index / stepCount) * 100}%` }}
            />
          </div>
          {usesHooves && (
            <div className="flex items-center" title="Hooves (energy)" role="img" aria-label={`${hooves} of ${MAX_HOOVES} Hooves left`}>
              {Array.from({ length: MAX_HOOVES }).map((_, i) => (
                <Horseshoe key={i} filled={i < hooves} size={24} />
              ))}
            </div>
          )}
        </div>
        <div className="mx-auto mt-3 max-w-2xl">
          <QuiltBand />
        </div>
      </header>

      {/* Exercise body */}
      <main ref={stage} tabIndex={-1} className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
        <p className="mb-2 font-body text-sm font-semibold uppercase tracking-wide text-wood-600">
          {lesson.title} · {index + 1} / {stepCount}
        </p>
        <div key={index}>
          {isIntro ? (
            <Introduce exercise={exercise} />
          ) : (
            renderExercise(exercise, value, setValue, phase === "checked", check)
          )}
        </div>
      </main>

      {/* Feedback + action footer */}
      <footer
        className={`sticky bottom-0 border-t-4 px-4 py-5 transition-colors ${
          isIntro
            ? "border-wheat-400 bg-wheat-50"
            : phase === "checked"
              ? lastCorrect
                ? "border-wheat-400 bg-wheat-50"
                : "border-barn-400 bg-barn-50"
              : "border-wood-200 bg-cream"
        }`}
      >
        <div className="mx-auto flex max-w-2xl items-center gap-4">
          {isIntro ? (
            <>
              <p className="font-body text-sm text-wood-600">No quiz here, just meet the word. 👋</p>
              <button
                type="button"
                key={index}
                autoFocus
                onClick={advance}
                className={button("wheat", "ml-auto")}
              >
                {index + 1 >= stepCount ? "Finish" : "Got it!"}
              </button>
            </>
          ) : (
            <>
              {phase === "checked" && (
                <div role="status" className="flex items-center gap-3">
                  <Dobbin mood={mood} size={72} variant="bust" />
                  <div>
                    <p className="font-display text-lg text-wood-800">{bark}</p>
                    <span className="sr-only">{lastCorrect ? "Correct." : "Incorrect."}</span>
                    {spellingTip && (
                      <p className="font-body text-sm text-wood-700">
                        Close enough! It&apos;s usually spelled <span className="font-semibold">{spellingTip}</span>.
                      </p>
                    )}
                    {!lastCorrect && correctAnswerText(exercise) && (
                      <p className="font-body text-sm text-barn-700">
                        Answer: <span className="font-semibold">{correctAnswerText(exercise)}</span>
                        {phoneticFor(correctAnswerText(exercise)) && (
                          <span className="text-barn-700"> ({phoneticFor(correctAnswerText(exercise))})</span>
                        )}
                      </p>
                    )}
                    {exercise.type === "true_false" && exercise.explanation && (
                      <p className="font-body text-sm text-wood-700">{exercise.explanation}</p>
                    )}
                  </div>
                </div>
              )}

              <div className="ml-auto">
                {phase === "answering" ? (
                  <button
                    key="check"
                    type="button"
                    disabled={!ready}
                    onClick={check}
                    className={button("sky")}
                  >
                    Check
                  </button>
                ) : (
                  <button
                    key="continue"
                    type="button"
                    autoFocus
                    onClick={quizContinue}
                    className={button(lastCorrect ? "wheat" : "barn")}
                  >
                    {index + 1 >= stepCount ? "Finish" : "Continue"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}

function renderExercise(
  exercise: Exercise,
  value: AnswerValue | null,
  setValue: (v: AnswerValue) => void,
  checked: boolean,
  onEnter: () => void,
) {
  switch (exercise.type) {
    case "introduce":
      return <Introduce exercise={exercise} />; // handled via the isIntro branch; here for exhaustiveness
    case "multiple_choice":
      return (
        <MultipleChoice
          exercise={exercise}
          value={(value as string) ?? null}
          onChange={setValue}
          checked={checked}
        />
      );
    case "translate":
      return (
        <Translate
          exercise={exercise}
          value={(value as string) ?? null}
          onChange={setValue}
          checked={checked}
          onEnter={onEnter}
        />
      );
    case "word_bank":
      return (
        <WordBank
          exercise={exercise}
          value={(value as string[]) ?? null}
          onChange={setValue}
          checked={checked}
        />
      );
    case "matching":
      return (
        <Matching
          exercise={exercise}
          value={(value as string[]) ?? null}
          onChange={setValue}
          checked={checked}
        />
      );
    case "true_false":
      return (
        <TrueFalse
          exercise={exercise}
          value={(value as string) ?? null}
          onChange={setValue}
          checked={checked}
        />
      );
  }
}

function OutOfHooves({ progress }: { progress: ProgressState }) {
  const regen = formatCountdown(msUntilNextHoof(progress.energy));
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 bg-parchment px-6 text-center">
      <Dobbin mood="sleepy" size={180} />
      <h1 className="font-display text-3xl text-wood-800">Dobbin&apos;s plumb tuckered out</h1>
      <p className="max-w-md font-body text-lg text-wood-600">
        Fresh out of Hooves. Dobbin&apos;s having a lie-down in the hay. The next one trots back in{" "}
        <span className="font-semibold text-barn-600">{regen}</span>. Mosey on back then and keep that
        streak alive. 🌾
      </p>
      <Link
        href="/"
        className={button("wood")}
      >
        Back to the barn
      </Link>
      <p className="max-w-md font-body text-wood-700">
        Still full of oats? <Link href="/practice" className="font-bold text-sky-700 underline">Practice freely</Link>, or{" "}
        <Link href="/progress" className="font-bold text-sky-700 underline">switch off Hooves</Link>.
      </p>
    </div>
  );
}

function LessonComplete({
  lesson,
  correct,
  mistakes,
  total,
  progress,
  streakBefore,
  onRestart,
}: {
  lesson: Lesson;
  correct: number;
  mistakes: number;
  total: number;
  progress: ProgressState;
  streakBefore: number;
  onRestart: () => void;
}) {
  const upNext = nextLesson(progress);
  const result = { total, correct, mistakes };
  const passed = isLessonPassed(result);
  const streakNow = displayStreak(progress.streak);
  const advancedStreak = streakNow > streakBefore;
  const perfect = mistakes === 0 && passed;
  const earned = passed ? lessonXp(result, streakBefore) : 0;

  const mood: DobbinMood = perfect || advancedStreak ? "streak" : passed ? "complete" : "incorrect";

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-5 bg-parchment px-6 text-center">
      <Dobbin mood={mood} size={190} />
      <h1 className="font-display text-4xl text-wood-800">
        {perfect ? "Not a hoof wrong!" : passed ? "That'll do, Dobbin!" : "Whoa there!"}
      </h1>

      {advancedStreak && (
        <p className="rounded-full bg-barn-100 px-4 py-1 font-display text-barn-700">
          🔥 {streakNow}-day streak, and you&apos;re on a roll (a hay roll)!
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        <Stat label="Score" value={`${correct}/${total}`} />
        <Stat label="XP earned" value={`+${earned}`} />
        {progress.pace === "steady" && <Stat label="Hooves left" value={`${progress.energy.hooves}`} />}
      </div>

      {!passed && (
        <p className="max-w-md font-body text-wood-600">
          Need 60% to pass this one. No XP yet, but nothing lost. Dust off and hop back on! 🐴
        </p>
      )}

      <div className="mt-2 flex flex-wrap justify-center gap-3">
        {!passed ? (
          <button type="button" autoFocus onClick={onRestart} className={button("sky")}>Try again</button>
        ) : (
          upNext &&
          upNext.lesson_id !== lesson.lesson_id && (
            <Link href={`/lesson/${upNext.lesson_id}`} autoFocus className={button("wheat")}>
              Next: {upNext.title.replace(/^Milestone: /, "")}
            </Link>
          )
        )}
        <Link href="/" className={button("plain")}>Back to the path</Link>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[6rem] rounded-chunky border-4 border-wood-200 bg-white px-4 py-3 shadow-pop-sm">
      <div className="font-display text-2xl text-wood-800">{value}</div>
      <div className="font-body text-xs uppercase tracking-wide text-wood-600">{label}</div>
    </div>
  );
}

/** Which units are open to a learner, and what they should do next (PRD 6.3). */

import { UNITS } from "@/content/units";
import type { Lesson, UnitMeta } from "./types";
import { getLesson, getLessonsForUnit, vocabIdsForUnit } from "./content";
import { ProgressState, unitMastery } from "./progress";

export type Availability = "available" | "locked" | "coming_soon";

/** Live availability of a unit: its content, the learner's pace, then the mastery gate. */
export function unitAvailability(unit: UnitMeta, progress: ProgressState): Availability {
  if (getLessonsForUnit(unit.id).length === 0) return "coming_soon";
  if (progress.pace === "open" || !unit.unlockAfter) return "available";
  // Never re-lock a unit the learner has already started.
  if (unit.lessonIds.some((id) => progress.completedLessons.includes(id))) return "available";
  return gateProgress(unit, progress) >= 1 ? "available" : "locked";
}

/** Progress (0-1) toward a unit's unlock gate. */
export function gateProgress(unit: UnitMeta, progress: ProgressState): number {
  if (!unit.unlockAfter || !unit.unlockAccuracy) return 1;
  const mastery = unitMastery(progress, vocabIdsForUnit(unit.unlockAfter));
  return Math.min(1, mastery / unit.unlockAccuracy);
}

/** First unfinished lesson in an open unit, or undefined when all caught up. */
export function nextLesson(progress: ProgressState): Lesson | undefined {
  const id = UNITS.filter((u) => unitAvailability(u, progress) === "available")
    .flatMap((u) => u.lessonIds)
    .find((lessonId) => !progress.completedLessons.includes(lessonId));
  return id ? getLesson(id) : undefined;
}

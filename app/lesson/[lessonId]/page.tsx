import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LESSONS, getLesson } from "@/lib/content";
import { LessonClient } from "@/components/LessonClient";

type Props = { params: Promise<{ lessonId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((l) => ({ lessonId: l.lesson_id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLesson((await params).lessonId);
  return {
    title: lesson?.title,
    description: lesson?.subtitle,
    // Interactive screens: the /words pages are the versions worth indexing.
    robots: { index: false, follow: true },
  };
}

export default async function LessonPage({ params }: Props) {
  const { lessonId } = await params;
  if (!getLesson(lessonId)) notFound();
  return <LessonClient lessonId={lessonId} />;
}

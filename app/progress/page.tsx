import type { Metadata } from "next";
import { ArticlePage } from "@/components/ArticlePage";
import { ProgressClient } from "@/components/ProgressClient";

export const metadata: Metadata = {
  title: "Progress and settings",
  description: "See your progress, change your pace, and back up or restore your lessons.",
  robots: { index: false, follow: true },
};

export default function ProgressPage() {
  return (
    <ArticlePage title="Progress and settings" intro={<p>How far you&apos;ve trotted, and how fast you want to go.</p>}>
      <ProgressClient />
    </ArticlePage>
  );
}

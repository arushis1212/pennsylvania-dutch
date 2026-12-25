import type { Metadata } from "next";
import { ReviewClient } from "@/components/ReviewClient";

export const metadata: Metadata = {
  title: "Daily Hex",
  description: "Review the Pennsylvania Dutch words you have learned and color in today's hex sign.",
  robots: { index: false, follow: true },
};

export default function ReviewPage() {
  return <ReviewClient />;
}

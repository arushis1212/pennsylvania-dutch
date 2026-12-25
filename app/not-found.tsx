import type { Metadata } from "next";
import Link from "next/link";
import { ArticlePage } from "@/components/ArticlePage";
import { button } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <ArticlePage title="This road goes nowhere" intro={<p>Dobbin took a wrong turn. The page you wanted isn&apos;t here.</p>}>
      <p className="mt-6"><Link href="/" className={button("wheat")}>Back to the path</Link></p>
    </ArticlePage>
  );
}

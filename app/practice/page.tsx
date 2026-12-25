import { pageMetadata } from "@/lib/metadata";
import { ArticlePage } from "@/components/ArticlePage";
import { PracticeClient } from "@/components/PracticeClient";

export const metadata = pageMetadata({
  title: "Pennsylvania Dutch Flashcards and Practice",
  description: "Free, unlimited Pennsylvania Dutch flashcards. Practice by topic, pick meanings or type words from memory, and review your weak spots.",
  path: "/practice",
});

export default function PracticePage() {
  return (
    <ArticlePage
      title="Free practice"
      intro={<p>Ten words at a time, as often as you like, starting with the ones you know least. Mistakes cost nothing here.</p>}
    >
      <PracticeClient />
    </ArticlePage>
  );
}

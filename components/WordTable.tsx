import type { VocabEntry } from "@/lib/types";
import { nounForms } from "@/lib/nouns";

/** Vocabulary list. Every word carries its id as an anchor, so entries can be linked to. */
export function WordTable({ words, caption }: { words: readonly VocabEntry[]; caption: string }) {
  return (
    <div className="overflow-hidden rounded-chunky border-4 border-wood-200 bg-white">
      <table className="w-full text-left">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-wood-100 font-display text-wood-800">
          <tr>
            <th scope="col" className="px-3 py-2.5 sm:px-4">Pennsylvania Dutch</th>
            <th scope="col" className="px-3 py-2.5 sm:px-4">English</th>
          </tr>
        </thead>
        <tbody>
          {words.map((v) => (
            <tr key={v.id} id={v.id} className="scroll-mt-32 border-t-2 border-wood-100 align-top target:bg-wheat-100">
              <th scope="row" className="px-3 py-2.5 font-normal sm:px-4">
                <span lang="pdc" className="text-lg font-bold text-wood-900">{v.deitsh}</span>
                <span className="block text-sm text-wood-600">{v.phonetic}</span>
              </th>
              <td className="px-3 py-2.5 sm:px-4">
                {v.english}
                {nounForms(v).length > 0 && (
                  <span className="block text-sm text-wood-600">{nounForms(v).join(" · ")}</span>
                )}
                {v.sources?.length === 0 && (
                  <span className="block text-sm text-barn-700">Not yet confirmed in a dictionary</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

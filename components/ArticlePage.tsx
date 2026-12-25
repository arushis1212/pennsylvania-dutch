import type { ReactNode } from "react";
import { AppHeader } from "@/components/AppHeader";
import { SiteFooter } from "@/components/SiteFooter";

/** Shell for reference pages: header, H1, a direct one-paragraph answer, then body. */
export function ArticlePage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-[100dvh]">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 pt-8 font-body text-wood-800">
        <h1 className="font-display text-3xl leading-tight text-wood-900 sm:text-4xl">{title}</h1>
        <div className="mt-3 text-lg leading-relaxed text-wood-700">{intro}</div>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-28 leading-relaxed">
      <h2 className="font-display text-2xl text-barn-700">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

/** Deitsch text, tagged so screen readers and search engines know the language. */
export function De({ children, className = "font-bold" }: { children: ReactNode; className?: string }) {
  return <span lang="pdc" className={className}>{children}</span>;
}

/** A simple, horizontally scrollable table. The first column is Deitsch unless told otherwise. */
export function Table({ caption, head, rows, deitschColumns = [0] }: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  deitschColumns?: number[];
}) {
  return (
    <div className="overflow-x-auto rounded-chunky border-4 border-wood-200 bg-white">
      <table className="w-full text-left text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-wood-100 font-display text-wood-800">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className="border-t-2 border-wood-100 align-top">
              {row.map((cell, c) => (
                <td
                  key={c}
                  lang={deitschColumns.includes(c) ? "pdc" : undefined}
                  className={`px-4 py-2.5 ${deitschColumns.includes(c) ? "font-bold" : "min-w-[8rem]"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

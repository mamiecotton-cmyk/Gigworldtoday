"use client";

import Link from "next/link";
import { CHAPTERS, type Chapter } from "@/content/blueprint";
import { useProgress } from "../useProgress";

export default function ChapterView({ chapter }: { chapter: Chapter }) {
  const { progress, toggle } = useProgress();
  const checked = new Set(progress[chapter.slug] ?? []);
  const idx = CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const prev = CHAPTERS[idx - 1];
  const next = CHAPTERS[idx + 1];

  return (
    <article>
      <p className="text-sm font-semibold text-amber-600 uppercase tracking-wide">
        Section {idx + 1} of {CHAPTERS.length} · {chapter.minutes} min
      </p>
      <h1 className="text-2xl sm:text-3xl font-bold mt-1 mb-4">{chapter.title}</h1>

      <div className="space-y-4 text-gray-800">
        {chapter.blocks.map((b, i) => {
          if (b.type === "p") return <p key={i}>{b.text}</p>;
          if (b.type === "h") return <h2 key={i} className="text-lg font-bold pt-2">{b.text}</h2>;
          if (b.type === "list")
            return (
              <ul key={i} className="list-disc pl-5 space-y-1.5">
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            );
          if (b.type === "note")
            return (
              <p key={i} className="bg-amber-50 border-l-4 border-amber-500 rounded p-3 text-sm">
                {b.text}
              </p>
            );
          return (
            <div key={i} className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-200">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    {b.head.map((h) => (
                      <th key={h} className="text-left p-2 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r, ri) => (
                    <tr key={ri} className="border-t border-gray-200 align-top">
                      {r.map((c, ci) => (
                        <td key={ci} className={`p-2 ${ci === 0 ? "font-semibold" : ""}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>

      <section className="mt-8 bg-white/90 border border-gray-200 rounded-xl p-5">
        <h2 className="font-bold mb-3">Quick checklist</h2>
        <ul className="space-y-2">
          {chapter.checklist.map((item, i) => (
            <li key={item}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 accent-amber-500"
                  checked={checked.has(i)}
                  onChange={() => toggle(chapter.slug, i)}
                />
                <span className={checked.has(i) ? "line-through text-gray-500" : ""}>{item}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 flex justify-between gap-3">
        {prev ? (
          <Link href={`/members/rental-blueprint/${prev.slug}`} className="text-sm text-blue-600 underline">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/members/rental-blueprint/${next.slug}`}
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg text-sm"
          >
            Next: {next.title} →
          </Link>
        ) : (
          <Link
            href="/members/rental-blueprint"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-4 py-2 rounded-lg text-sm"
          >
            Back to overview
          </Link>
        )}
      </div>
    </article>
  );
}

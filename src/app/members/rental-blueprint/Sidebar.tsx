"use client";

import Link from "next/link";
import type { ChapterMeta } from "@/content/blueprint";
import { useProgress } from "./useProgress";

export function isDone(checked: number[] | undefined, total: number) {
  return !!checked && checked.length >= total;
}

// Receives navigation metadata only (slug/title/checklist size) from the
// server page — never the chapter bodies, which stay server-side.
export default function Sidebar({
  current,
  chapters,
}: {
  current?: string;
  chapters: ChapterMeta[];
}) {
  const { progress } = useProgress();
  const doneCount = chapters.filter((c) => isDone(progress[c.slug], c.checklistCount)).length;
  const pct = Math.round((doneCount / chapters.length) * 100);

  return (
    <nav aria-label="Blueprint sections" className="bg-white/90 border border-gray-200 rounded-xl p-4">
      <Link href="/members/rental-blueprint" className="font-bold block mb-1">
        The No-Car Gig Blueprint
      </Link>
      <p className="text-xs text-gray-500 mb-1">
        {doneCount} of {chapters.length} sections done
      </p>
      <div className="h-2 bg-gray-200 rounded-full mb-4" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-2 bg-amber-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
      <ol className="space-y-1">
        {chapters.map((c, i) => {
          const done = isDone(progress[c.slug], c.checklistCount);
          const active = c.slug === current;
          return (
            <li key={c.slug}>
              <Link
                href={`/members/rental-blueprint/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-sm ${
                  active ? "bg-amber-100 font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span
                  className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                    done ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span>{c.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

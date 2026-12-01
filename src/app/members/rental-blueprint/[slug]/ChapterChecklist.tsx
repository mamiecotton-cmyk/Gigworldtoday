"use client";

import { useProgress } from "../useProgress";

// The interactive checklist for one chapter. The chapter body itself is
// rendered by the server page; this client island only receives the
// checklist items for the chapter the signed-in buyer is viewing.
export default function ChapterChecklist({
  slug,
  items,
}: {
  slug: string;
  items: string[];
}) {
  const { progress, toggle } = useProgress();
  const checked = new Set(progress[slug] ?? []);

  return (
    <section className="mt-8 bg-white/90 border border-gray-200 rounded-xl p-5">
      <h2 className="font-bold mb-3">Quick checklist</h2>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={item}>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="mt-1 h-5 w-5 accent-amber-500"
                checked={checked.has(i)}
                onChange={() => toggle(slug, i)}
              />
              <span className={checked.has(i) ? "line-through text-gray-500" : ""}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

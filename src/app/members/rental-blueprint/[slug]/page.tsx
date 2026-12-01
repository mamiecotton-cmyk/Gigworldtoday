import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getMemberAccess, RENTAL_BLUEPRINT_SLUG } from "@/lib/purchases";
import { CHAPTERS, getChapter, getChapterMeta } from "@/content/blueprint";
import Sidebar from "../Sidebar";
import ChapterChecklist from "./ChapterChecklist";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The No-Car Gig Blueprint | Members",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ slug: string }> };

export default async function ChapterPage({ params }: Props) {
  const { slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();

  const { user, hasPurchase } = await getMemberAccess(RENTAL_BLUEPRINT_SLUG);
  if (!user) redirect(`/login?redirectTo=/members/rental-blueprint/${slug}`);
  if (!hasPurchase) redirect("/members/rental-blueprint");

  // The chapter body is rendered here, on the server, after the purchase
  // check above — it is never sent to a client component, so the paid
  // content stays out of the public JS bundle. Only the checklist items
  // for this chapter are passed to the small client island below.
  const idx = CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const prev = CHAPTERS[idx - 1];
  const next = CHAPTERS[idx + 1];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-[260px_1fr]">
      <aside className="md:sticky md:top-4 self-start">
        <Sidebar current={slug} chapters={getChapterMeta()} />
      </aside>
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

        <ChapterChecklist slug={chapter.slug} items={chapter.checklist} />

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
    </main>
  );
}

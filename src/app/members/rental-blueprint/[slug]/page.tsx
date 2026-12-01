import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getMemberAccess, RENTAL_BLUEPRINT_SLUG } from "@/lib/purchases";
import { getChapter } from "@/content/blueprint";
import Sidebar from "../Sidebar";
import ChapterView from "./ChapterView";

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

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-[260px_1fr]">
      <aside className="md:sticky md:top-4 self-start">
        <Sidebar current={slug} />
      </aside>
      <ChapterView chapter={chapter} />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getMemberAccess, RENTAL_BLUEPRINT_SLUG } from "@/lib/purchases";
import { CHAPTERS, getChapterMeta } from "@/content/blueprint";
import ShareButton from "@/components/ShareButton";
import Sidebar from "./Sidebar";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The No-Car Gig Blueprint | Members",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ paid?: string }>;
};

export default async function MembersRentalBlueprintPage({ searchParams }: Props) {
  const { paid } = await searchParams;
  const { user, hasPurchase } = await getMemberAccess(RENTAL_BLUEPRINT_SLUG);

  if (!user) {
    redirect("/login?redirectTo=/members/rental-blueprint");
  }

  if (!hasPurchase) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-12 text-center">
        {paid ? (
          <>
            <h1 className="text-2xl font-bold mb-3">Payment received</h1>
            <p className="text-gray-700 mb-4">
              We&apos;re unlocking your access now. This usually takes a few seconds.
            </p>
            <Link
              href="/members/rental-blueprint"
              className="inline-block bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-lg"
            >
              Refresh
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold mb-3">Members only</h1>
            <p className="text-gray-700 mb-4">
              The full No-Car Gig Blueprint is available for $9.99.
            </p>
            <Link
              href="/api/checkout"
              className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold px-6 py-3 rounded-lg"
            >
              Get the full blueprint
            </Link>
            <p className="mt-4 text-sm">
              <Link href="/rental-blueprint" className="text-blue-600 underline">
                Read the free overview
              </Link>
            </p>
          </>
        )}
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-[260px_1fr]">
      <aside className="md:sticky md:top-4 self-start">
        <Sidebar chapters={getChapterMeta()} />
      </aside>

      <div>
        <h1 className="text-3xl font-bold mb-2">The No-Car Gig Blueprint</h1>
        <p className="text-gray-600 mb-6">
          Short sections, about a minute each. Jump to what you need most, and check things off as
          you go. Your progress is saved in this browser.
        </p>

        <div className="grid gap-3 sm:grid-cols-2 mb-8">
          {CHAPTERS.map((c, i) => (
            <Link
              key={c.slug}
              href={`/members/rental-blueprint/${c.slug}`}
              className="bg-white/90 border border-gray-200 rounded-xl p-4 hover:border-amber-500"
            >
              <p className="text-xs text-gray-500">
                Section {i + 1} · {c.minutes} min
              </p>
              <p className="font-semibold">{c.title}</p>
              <p className="text-sm text-gray-600">{c.blurb}</p>
            </Link>
          ))}
        </div>

        <section className="bg-white/90 border border-gray-200 rounded-xl p-5 mb-4">
          <h2 className="text-lg font-bold mb-1">Bonus: the full PDF and printable tracker</h2>
          <p className="text-gray-700 text-sm mb-3">Keep a copy for offline reading and printing.</p>
          <a
            href="/api/members/rental-blueprint/download"
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold px-5 py-2.5 rounded-lg"
          >
            Download the PDF
          </a>
        </section>

        <section className="bg-white/90 border border-gray-200 rounded-xl p-5 mb-4">
          <h2 className="text-lg font-bold mb-1">Ready to book?</h2>
          <p className="text-gray-700 text-sm mb-3">
            My booking tips and the link I use are on this page.
          </p>
          <Link
            href="/rent-for-gig-work"
            className="inline-block border-2 border-amber-500 text-amber-700 font-bold px-5 py-2.5 rounded-lg hover:bg-amber-50"
          >
            Open the booking page
          </Link>
        </section>

        <section className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-5">
          <h2 className="text-lg font-bold mb-1">Know someone who needs this?</h2>
          <p className="text-gray-700 text-sm mb-3">
            Send them the free one-page recap. They can grab the full blueprint from there.
          </p>
          <ShareButton
            url="/rental-blueprint"
            title="I made $8,000+ in a month without my own car"
            text="Mamie's free recap of how she works the gig apps from a weekly rental."
          />
        </section>
      </div>
    </main>
  );
}

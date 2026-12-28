import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import { SURAH_TAJWEED_GUIDES } from "@/lib/seo/surahGuides";

export const metadata: Metadata = {
  title: "Quran Recitation & Tajweed Guides — Tilawah Blog",
  description:
    "Read practical Tajweed guides, common recitation mistakes by surah, and step-by-step practice tips to improve your Quran recitation.",
  alternates: {
    canonical: "/guides",
  },
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#1a1208]">
      <Header />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <section className="flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#1e5e4a]">
            Tilawah Guides &amp; Blog
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1208]">
            Quran Recitation &amp; Tajweed Guides
          </h1>
          <p className="text-sm text-zinc-600 max-w-2xl">
            Focused guides on common Tajweed mistakes, Madd counts, Qalqalah, and step-by-step practice for each surah.
          </p>
        </section>

        {/* Featured Guides */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/learn-surah-al-fatiha-with-tajweed"
            className="bg-white border border-[#c8993c]/30 hover:border-[#1e5e4a] rounded-2xl p-6 flex flex-col gap-2 shadow-xs transition-all hover:-translate-y-0.5"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1e5e4a]">
              Featured Guide • Surah 1
            </span>
            <h2 className="text-lg font-bold text-[#1a1208]">
              Learn Surah Al-Fatiha with Tajweed
            </h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Master Madd Lazim in Wala al-Dallin, Shaddah on Iyyaka, and heavy letters in Al-Sirat.
            </p>
          </Link>

          <Link
            href="/practice-surah-al-mulk-recitation"
            className="bg-white border border-[#c8993c]/30 hover:border-[#1e5e4a] rounded-2xl p-6 flex flex-col gap-2 shadow-xs transition-all hover:-translate-y-0.5"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#1e5e4a]">
              Featured Guide • Surah 67
            </span>
            <h2 className="text-lg font-bold text-[#1a1208]">
              Practice Surah Al-Mulk Recitation
            </h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              Nightly recitation guide covering Qalqalah, Ikhfa, and Madd &apos;Arid lis-Sukoon.
            </p>
          </Link>
        </section>

        {/* Common Tajweed Mistakes by Surah */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1a1208]">
            Common Tajweed Mistakes by Surah
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SURAH_TAJWEED_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/common-tajweed-mistakes/${guide.slug}`}
                className="bg-white border border-zinc-200/80 hover:border-[#1e5e4a] rounded-2xl p-5 flex flex-col justify-between gap-3 transition-all hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Surah {guide.surahNumber}
                    </span>
                    <span className="font-amiri text-lg text-[#c8993c]">
                      {guide.arabicName}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#1a1208]">
                    Common Tajweed Mistakes in Surah {guide.englishName}
                  </h3>
                  <p className="text-xs text-zinc-600 line-clamp-2">
                    {guide.summary}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[#1e5e4a]">
                  Read guide
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

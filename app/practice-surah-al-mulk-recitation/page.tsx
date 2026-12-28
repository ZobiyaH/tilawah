import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import { getSurahGuideBySlug } from "@/lib/seo/surahGuides";

export const metadata: Metadata = {
  title: "Practice Surah Al-Mulk Recitation Online — AI Tajweed Checker",
  description:
    "Practice Surah Al-Mulk recitation aloud with instant AI word tracking, Qalqalah and Madd tips, and verse-by-verse mode on Tilawah.",
  keywords: [
    "practice surah al mulk recitation",
    "surah al mulk recitation online",
    "learn surah mulk with tajweed",
    "tilawah surah al mulk",
  ],
  alternates: {
    canonical: "/practice-surah-al-mulk-recitation",
  },
};

export default function PracticeSurahAlMulkPage() {
  const guide = getSurahGuideBySlug("al-mulk")!;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#1a1208]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <section className="bg-white border border-[#c8993c]/25 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#1e5e4a]">
            Surah 67 • 30 Verses • Live AI Practice
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1208] leading-tight">
            Practice Surah Al-Mulk Recitation
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {guide.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/recite/67"
              className="px-6 py-3 rounded-xl bg-[#1e5e4a] hover:bg-emerald text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
            >
              Start Surah Al-Mulk Recitation
            </Link>
            <Link
              href="/common-tajweed-mistakes/al-mulk"
              className="px-6 py-3 rounded-xl bg-[#faf6ee] border border-[#c8993c]/40 text-[#1a1208] hover:border-[#c8993c] font-bold text-xs uppercase tracking-wider transition-all"
            >
              View Common Tajweed Mistakes
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1a1208]">
            Key Tajweed Focus in Surah Al-Mulk
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {guide.keyTajweedRules.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-zinc-200/80 rounded-2xl p-5 flex flex-col gap-2"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#1e5e4a]">
                  {item.name}
                </span>
                <p className="font-amiri text-2xl text-[#1a1208] py-1">
                  {item.example}
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  {item.rule}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white border border-zinc-200/80 rounded-2xl p-6 flex flex-col gap-3">
          <h2 className="text-lg font-bold text-[#1a1208]">
            How to Practice Effectively
          </h2>
          <ol className="list-decimal list-inside text-xs sm:text-sm text-zinc-600 flex flex-col gap-2">
            <li>Open Surah Al-Mulk in <strong>Live Flow</strong> for continuous nightly recitation, or <strong>Verse-by-Verse</strong> to drill difficult ayat.</li>
            <li>Tap any word to hear Qari pronunciation before reciting.</li>
            <li>Use <strong>Hear what you said</strong> after each verse to compare your Madd and Qalqalah.</li>
          </ol>
        </section>
      </main>
    </div>
  );
}

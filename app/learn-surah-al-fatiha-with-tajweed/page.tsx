import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import { getSurahGuideBySlug } from "@/lib/seo/surahGuides";

export const metadata: Metadata = {
  title: "Learn Surah Al-Fatiha with Tajweed — Free AI Recitation Practice",
  description:
    "Learn Surah Al-Fatiha with proper Tajweed rules, listen to word-by-word pronunciation, and recite aloud with instant AI feedback on Tilawah.",
  keywords: [
    "learn surah al fatiha with tajweed",
    "surah al fatiha tajweed",
    "practice surah fatiha online",
    "tilawah al fatiha",
  ],
  alternates: {
    canonical: "/learn-surah-al-fatiha-with-tajweed",
  },
};

export default function LearnSurahAlFatihaPage() {
  const guide = getSurahGuideBySlug("al-fatiha")!;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#1a1208]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <section className="bg-white border border-[#c8993c]/25 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-4">
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#1e5e4a]">
            Surah 1 • 7 Verses • Tajweed Guide
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1208] leading-tight">
            Learn Surah Al-Fatiha with Tajweed
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {guide.summary}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/recite/1"
              className="px-6 py-3 rounded-xl bg-[#1e5e4a] hover:bg-emerald text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
            >
              Recite Al-Fatiha Now
            </Link>
            <Link
              href="/learn/short-surahs"
              className="px-6 py-3 rounded-xl bg-[#faf6ee] border border-[#c8993c]/40 text-[#1a1208] hover:border-[#c8993c] font-bold text-xs uppercase tracking-wider transition-all"
            >
              Step-by-Step Learning Mode
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1a1208]">
            Essential Tajweed Rules in Surah Al-Fatiha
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

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1a1208]">
            3 Common Mistakes to Avoid
          </h2>
          <div className="flex flex-col gap-3">
            {guide.commonMistakes.map((m) => (
              <div
                key={m.title}
                className="bg-white border border-zinc-200/80 rounded-2xl p-5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[#1a1208]">{m.title}</h3>
                  <span className="text-[11px] font-bold text-[#c8993c]">{m.ayah}</span>
                </div>
                <p className="font-amiri text-xl text-[#1e5e4a]">{m.arabicExample}</p>
                <p className="text-xs text-zinc-600">
                  <strong>Mistake:</strong> {m.mistake}
                </p>
                <p className="text-xs text-[#1e5e4a]">
                  <strong>How to fix:</strong> {m.correction}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

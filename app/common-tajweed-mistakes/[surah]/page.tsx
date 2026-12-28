import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Layout/Header";
import {
  SURAH_TAJWEED_GUIDES,
  getSurahGuideBySlug,
} from "@/lib/seo/surahGuides";

export function generateStaticParams() {
  return SURAH_TAJWEED_GUIDES.map((g) => ({ surah: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { surah: string };
}): Metadata {
  const guide = getSurahGuideBySlug(params.surah);
  if (!guide) {
    return { title: "Tajweed Guide Not Found" };
  }
  return {
    title: guide.seoTitle,
    description: guide.seoDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: `/common-tajweed-mistakes/${guide.slug}`,
    },
  };
}

export default function CommonTajweedMistakesPage({
  params,
}: {
  params: { surah: string };
}) {
  const guide = getSurahGuideBySlug(params.surah);
  if (!guide) {
    notFound();
  }

  const faqJsonLd =
    guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] text-[#1a1208]">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-10 flex flex-col gap-8">
        <section className="bg-white border border-[#c8993c]/25 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#1e5e4a]">
              Surah {guide.surahNumber} • {guide.totalAyat} Verses
            </span>
            <span className="font-amiri text-2xl text-[#c8993c]">
              {guide.arabicName}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1a1208] leading-tight">
            Common Tajweed Mistakes in Surah {guide.englishName}
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            {guide.summary}
          </p>
          <div className="pt-2">
            <Link
              href={`/recite/${guide.surahId}`}
              className="inline-block px-6 py-3 rounded-xl bg-[#1e5e4a] hover:bg-emerald text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all"
            >
              Practice Surah {guide.englishName} with AI
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-[#1a1208]">
            Mistakes &amp; How to Fix Them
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
                  <strong>Correction:</strong> {m.correction}
                </p>
              </div>
            ))}
          </div>
        </section>

        {guide.faqs.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-bold text-[#1a1208]">
              Frequently Asked Questions
            </h2>
            {guide.faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-zinc-200/80 rounded-2xl p-5 flex flex-col gap-1.5"
              >
                <h3 className="font-bold text-sm text-[#1a1208]">{faq.q}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </section>
        )}

        <section className="flex flex-col gap-3 pt-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
            More Surah Tajweed Guides
          </h2>
          <div className="flex flex-wrap gap-2">
            {SURAH_TAJWEED_GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
              <Link
                key={g.slug}
                href={`/common-tajweed-mistakes/${g.slug}`}
                className="px-3 py-1.5 rounded-full bg-white border border-zinc-200 text-xs font-bold text-[#1a1208] hover:border-[#1e5e4a] transition-all"
              >
                Surah {g.englishName}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

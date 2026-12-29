import type { Metadata } from "next";
import { ALL_SURAHS } from "@/lib/quran/surahs";

export function generateMetadata({
  params,
}: {
  params: { surahId: string };
}): Metadata {
  const surah = ALL_SURAHS.find((s) => s.id === params.surahId);
  const name = surah ? `Surah ${surah.englishName}` : "Quran Recitation";
  const ogUrl = `/api/og?title=${encodeURIComponent(name)}&subtitle=${encodeURIComponent("Recite aloud & get instant Tajweed feedback")}&badge=${encodeURIComponent("Tilawah")}`;

  return {
    title: `${name} — Recite & Check Tajweed`,
    description: `Recite ${name} aloud on Tilawah and get instant word-by-word Tajweed feedback.`,
    openGraph: {
      title: `${name} — Tilawah`,
      description: `Recite ${name} aloud on Tilawah and get instant word-by-word Tajweed feedback.`,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `${name} on Tilawah`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — Tilawah`,
      description: `Recite ${name} aloud on Tilawah.`,
      images: [ogUrl],
    },
  };
}

export default function ReciteSurahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

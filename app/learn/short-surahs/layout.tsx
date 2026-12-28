import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learn Short Surahs with Tajweed — Step-by-Step AI Practice",
  description:
    "Learn and recite short Quran surahs (Al-Fatiha, Al-Bayyinah, Al-Ikhlas, Al-Falaq, An-Nas) with Sheikh Al-Husary audio, word-by-word drills, and instant AI Tajweed feedback.",
  keywords: [
    "learn short surahs",
    "surah al fatiha tajweed",
    "surah al ikhlas recitation",
    "quran recitation for beginners",
    "tilawah short surahs",
  ],
  alternates: {
    canonical: "/learn/short-surahs",
  },
  openGraph: {
    title: "Learn Short Surahs with Tajweed — Tilawah",
    description:
      "Listen to Sheikh Al-Husary, practice word-by-word and ayah-by-ayah, and get instant AI recitation feedback.",
    url: "https://tilawah.site/learn/short-surahs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn Short Surahs with Tajweed — Tilawah",
    description:
      "Step-by-step Quran recitation practice with instant AI feedback.",
  },
};

export default function ShortSurahsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

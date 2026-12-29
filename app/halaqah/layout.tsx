import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tilawah Halaqah — Weekly Quran Challenge",
  description:
    "Join our weekly Quran recitation challenge on Tilawah. Invite friends, family, and weekend madrasah classes.",
  openGraph: {
    title: "Tilawah Halaqah — Weekly Quran Challenge",
    description:
      "Join our weekly Quran recitation challenge on Tilawah and track your goals together.",
    images: [
      {
        url: "/api/og?title=Tilawah%20Halaqah&subtitle=Weekly%20Quran%20Recitation%20Challenge&badge=Join%20Free",
        width: 1200,
        height: 630,
        alt: "Tilawah Halaqah Weekly Quran Challenge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tilawah Halaqah — Weekly Quran Challenge",
    description: "Join our weekly Quran recitation challenge on Tilawah.",
    images: [
      "/api/og?title=Tilawah%20Halaqah&subtitle=Weekly%20Quran%20Recitation%20Challenge&badge=Join%20Free",
    ],
  },
};

export default function HalaqahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

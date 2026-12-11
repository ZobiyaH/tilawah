import type { Metadata, Viewport } from "next";
import { Amiri_Quran, Lato } from "next/font/google";

import { ToastProvider } from "@/components/UI/Toast";
import { ThemeProvider } from "@/components/ThemeProvider";
import Footer from "@/components/Layout/Footer";
import EmailCaptureModal from "@/components/UI/EmailCaptureModal";
import { FeedbackButton } from "@/components/feedback/FeedbackButton";
import { InstallPrompt } from "@/components/InstallPrompt";
import { PWAUpdater } from "@/components/PWAUpdater";
import { AnalyticsTracker } from "@/components/Analytics/AnalyticsTracker";
import { AuthSyncProvider } from "@/components/providers/AuthSyncProvider";

import { GA_ID } from "@/lib/analytics/ga";

import "./globals.css";

const amiriQuran = Amiri_Quran({
  weight: "400",
  subsets: ["arabic"],
  variable: "--font-amiri-quran",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1e5e4a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tilawah.site"),
  manifest: "/manifest.json",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Tilawah",
  },

  title: {
    default: "Tilawah — AI Quran Recitation Checker & Tajweed Teacher",
    template: "%s | Tilawah",
  },

  description:
    "Tilawah is a free online AI Quran recitation & Tajweed checker—no download required. Recite aloud, get instant word correction, and learn from scratch.",

  keywords: [
    "tilawah",
    "tilawa",
    "tilawah quran",
    "tilawa coran",
    "tilawah app",
    "tilawah.site",
    "tajweed checker online",
    "quran recitation checker",
    "quran recitation checker without download",
    "online quran recitation checker",
    "quran voice checker",
    "tajweed learning app",
    "learn quran online free",
    "quran pronunciation corrector",
    "tajweed rules for beginners",
    "quran recitation practice",
    "learn arabic quran",
    "quran for beginners",
    "islamic learning app",
    "quran memorization help",
    "online quran teacher",
    "free quran app",
    "quran recitation with tajweed",
    "learn surah al fatiha",
    "quran learning website",
  ],

  authors: [{ name: "Tilawah", url: "https://tilawah.site" }],
  creator: "Tilawah",
  publisher: "Tilawah",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://tilawah.site",
  },

  openGraph: {
    title: "Tilawah — AI Quran Recitation Checker & Tajweed Teacher",
    description:
      "Recite the Quran. Get corrected instantly. Learn Tajweed from scratch with verified Qari audio.",
    url: "https://tilawah.site",
    siteName: "Tilawah",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Tilawah — Quran Recitation Checker & Tajweed Teacher",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Tilawah — AI Quran Recitation Checker & Tajweed Teacher",
    description:
      "Real-time Tajweed correction. Verified Qari audio. Learn from basics.",
    images: ["/icon.png"],
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },

  verification: {
    google: "nE31zfopQ4RKaFt2p-kyhvABVCOhPz25aJ_3GwwS0hM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        <link rel="apple-touch-icon" href="/icons/icon-192.png" />

        <meta name="mobile-web-app-capable" content="yes" />

        <meta name="apple-mobile-web-app-capable" content="yes" />

        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* Google Analytics */}
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />

            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://tilawah.site/#website",
                  url: "https://tilawah.site",
                  name: "Tilawah",
                  alternateName: ["Tilawah Quran", "Tilawah App", "Tilawa"],
                  description:
                    "Free online AI Quran recitation checker and Tajweed teacher—no download required.",
                  inLanguage: ["en", "ar"],
                },
                {
                  "@type": "Organization",
                  "@id": "https://tilawah.site/#organization",
                  name: "Tilawah",
                  url: "https://tilawah.site",
                  logo: "https://tilawah.site/icon.png",
                  email: "tilawah@tilawah.site",
                },
                {
                  "@type": "WebApplication",
                  name: "Tilawah",
                  url: "https://tilawah.site",
                  description:
                    "Free online AI Quran recitation checker with real-time Tajweed correction and verified Qari audio.",
                  applicationCategory: "EducationApplication",
                  operatingSystem: "Web Browser",
                  offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "USD",
                  },
                  audience: {
                    "@type": "Audience",
                    audienceType: "Muslims learning Quran recitation",
                  },
                },
                {
                  "@type": "FAQPage",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "What is Tilawah?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Tilawah (tilawah.site) is a free online AI-guided Quran recitation checker and Tajweed teacher that works directly in your browser without any download.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Can I check my Quran recitation and Tajweed online without downloading an app?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Open tilawah.site in any mobile or desktop browser, tap the microphone, and recite aloud to receive instant word-by-word accuracy feedback and verified Qari audio.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Is Tilawah free for beginners learning Quran from scratch?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes, Tilawah is 100% free and includes a 6-stage learning roadmap covering Arabic letters, Harakat, letter joining, essential Tajweed rules, common Quranic words, and short Surahs.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />
      </head>

      <body
        className={`${amiriQuran.variable} ${lato.variable} font-lato antialiased text-ink bg-parchment transition-colors duration-200 overflow-x-hidden`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {/* Global authentication and progress synchronization */}
          <AuthSyncProvider>
            <ToastProvider>
              <AnalyticsTracker />

              <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
                <div className="flex-grow w-full">{children}</div>

                <Footer />
              </div>

              <EmailCaptureModal />

              <FeedbackButton />

              <InstallPrompt />

              <PWAUpdater />
            </ToastProvider>
          </AuthSyncProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

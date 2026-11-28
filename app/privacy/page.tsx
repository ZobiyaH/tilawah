import React from "react";
import Link from "next/link";
import Header from "../../components/Layout/Header";
import BottomNav from "../../components/Layout/BottomNav";

export const metadata = {
  title: "Privacy Policy · Tilawah",
  description: "Privacy Policy and data protection terms for Tilawah Quran recitation app.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf6ee] dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200">
      <Header />

      <main className="flex-1 max-w-4xl mx-auto w-full px-5 py-10 flex flex-col gap-8">
        <div className="border-b border-[#c8993c]/30 pb-6">
          <Link
            href="/recite"
            className="text-xs font-bold text-[#c8993c] uppercase tracking-wider hover:underline inline-block mb-3"
          >
            Back to Recitation
          </Link>
          <h1 className="text-3xl sm:text-4xl font-amiri font-bold text-[#1e5e4a] dark:text-emerald-400">
            Privacy Policy
          </h1>
          <p className="text-xs text-zinc-500 mt-1 font-mono">
            Last Updated: November 2026
          </p>
        </div>

        <div className="flex flex-col gap-6 text-sm leading-relaxed">
          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              1. Overview
            </h2>
            <p>
              Welcome to <strong>Tilawah</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;app&rdquo;). We are committed to protecting your personal privacy while providing a high-quality, AI-guided Quran recitation and Tajweed learning experience.
            </p>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              2. Information We Collect
            </h2>
            <ul className="list-disc pl-5 flex flex-col gap-2">
              <li>
                <strong>Audio Data (Microphone):</strong> When you practice reciting, audio input is captured locally through your device&apos;s microphone solely to verify pronunciation against Quranic verses. Audio chunks are analyzed in real time via speech-recognition engines (such as Web Speech API and Groq Whisper). We do not permanently store or sell your private voice recordings on our servers.
              </li>
              <li>
                <strong>Account & Authentication:</strong> If you sign in using Google Authentication, we receive your basic public profile information (such as your name, email address, and profile photo) as authorized by Google OAuth consent.
              </li>
              <li>
                <strong>Progress & Analytics:</strong> Your recitation progress, bookmark preferences, accuracy scores, and session logs are saved locally in your browser storage or securely synced with your authenticated user profile.
              </li>
            </ul>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              3. How We Use Your Information
            </h2>
            <p>We process your data strictly to:</p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li>Provide instant phonetic comparison and Tajweed correction.</li>
              <li>Maintain your personal recitation streaks and learning roadmap.</li>
              <li>Authenticate your access to premium features and synced devices.</li>
              <li>Ensure system stability, prevent abuse, and improve recognition accuracy.</li>
            </ul>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              4. Third-Party Services
            </h2>
            <p>
              We integrate with trusted third-party service providers compliant with global security standards:
            </p>
            <ul className="list-disc pl-5 flex flex-col gap-1.5">
              <li><strong>Google OAuth:</strong> For identity verification and sign-in.</li>
              <li><strong>Supabase:</strong> For secure database management and authentication storage.</li>
              <li><strong>Payment Processors (Razorpay / Stripe):</strong> When processing subscriptions or one-time unlock payments, payment card details are encrypted and handled directly by the PCI-DSS certified gateway. We never view or store full card details.</li>
            </ul>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              5. Your Rights & Data Deletion
            </h2>
            <p>
              You have the right to request deletion of your account, reset your recitation records, or disconnect Google sign-in at any time. For inquiries or data deletion requests, contact us at <span className="font-semibold text-[#1e5e4a] dark:text-emerald-400">tilawah@tilawah.site</span>.
            </p>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

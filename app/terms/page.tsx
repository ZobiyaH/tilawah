import React from "react";
import Link from "next/link";
import Header from "../../components/Layout/Header";
import BottomNav from "../../components/Layout/BottomNav";

export const metadata = {
  title: "Terms of Service · Tilawah",
  description: "Terms and conditions for using the Tilawah recitation application.",
};

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="text-xs text-zinc-500 mt-1 font-mono">
            Last Updated: November 2026
          </p>
        </div>

        <div className="flex flex-col gap-6 text-sm leading-relaxed">
          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using <strong>Tilawah</strong>, you agree to comply with and be bound by these Terms of Service. If you do not agree, please discontinue using the service.
            </p>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              2. Educational & Recitation Purpose
            </h2>
            <p>
              Tilawah provides automated AI phonetic and Tajweed feedback to assist in Quranic practice. While we strive for the highest degree of accuracy matching standard Medina Mushaf scripts, automated systems may occasionally experience acoustic variations. The app is an educational companion and does not replace traditional certified Ijazah instruction with authorized scholars.
            </p>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              3. User Accounts
            </h2>
            <p>
              When signing in via Google OAuth, you are responsible for maintaining the confidentiality of your credentials and account access. You agree not to misuse or attempt unauthorized extraction of the application&apos;s audio services or APIs.
            </p>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              4. Purchases & Subscriptions
            </h2>
            <p>
              Certain premium learning modes, full Quran tracks, or offline access may be offered as optional one-time purchases or recurring subscriptions. All payments are billed securely via certified payment partners (such as Razorpay or Stripe).
            </p>
          </section>

          <section className="bg-white/80 dark:bg-zinc-900/60 p-6 rounded-2xl border border-[#c8993c]/20 shadow-sm flex flex-col gap-3">
            <h2 className="text-lg font-bold text-[#1e5e4a] dark:text-emerald-400">
              5. Contact Us
            </h2>
            <p>
              For legal inquiries, feedback, or support regarding our terms, please email us directly at <span className="font-semibold text-[#1e5e4a] dark:text-emerald-400">tilawah@tilawah.site</span>.
            </p>
          </section>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import PayPalSupportCard from '@/components/Support/PayPalSupportCard';

export const metadata: Metadata = {
  title: 'Support Tilawah',
  description:
    'Support Tilawah to help keep Quran recitation, Tajweed learning, and AI feedback free and accessible.',
};

export default function SupportPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Support Tilawah
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Your voluntary contribution helps cover server, audio, and AI recitation feedback
          costs so Tilawah remains free for everyone.
        </p>
      </div>

      <PayPalSupportCard />

      <div className="mt-8 text-center text-xs text-muted-foreground">
        <Link href="/" className="underline hover:text-foreground">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

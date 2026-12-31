import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Refund Policy | Tilawah',
  description: 'Refund and cancellation policy for voluntary contributions on Tilawah.',
};

export default function RefundPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Refund Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: December 31, 2026</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-lg font-semibold text-foreground">
            1. Voluntary Contributions
          </h2>
          <p className="mt-2">
            All payments made through our{' '}
            <Link href="/support" className="underline hover:text-foreground">
              Support page
            </Link>{' '}
            are voluntary contributions to help maintain and operate Tilawah. No physical
            goods or commercial services are exchanged for these contributions.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">2. Refund Eligibility</h2>
          <p className="mt-2">
            Because contributions are voluntary and immediately allocated toward platform
            operations, they are generally non-refundable. However, if you made an
            accidental duplicate payment, entered an incorrect amount by mistake, or
            believe an unauthorized transaction occurred, please contact us within 14 days
            of the transaction with your PayPal transaction ID.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">3. Payment Processing</h2>
          <p className="mt-2">
            All contributions are securely processed by PayPal. Tilawah does not collect,
            process, or store your credit card, debit card, or bank account details.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-foreground">4. Contact</h2>
          <p className="mt-2">
            For refund requests or billing questions, please reach out via the contact
            details listed in our{' '}
            <Link href="/terms" className="underline hover:text-foreground">
              Terms of Service
            </Link>{' '}
            or{' '}
            <Link href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </div>

      <div className="mt-10">
        <Link href="/support" className="text-sm underline hover:text-foreground">
          Back to Support
        </Link>
      </div>
    </main>
  );
}

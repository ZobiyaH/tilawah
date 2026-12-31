'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  PayPalOneTimePaymentButton,
  PayPalProvider,
} from '@paypal/react-paypal-js';
import { CheckCircle2, Heart, Lock, ShieldCheck } from 'lucide-react';

const PRESET_AMOUNTS = [5, 10, 25, 50, 100];

export default function PayPalSupportCard() {
  const [selectedPreset, setSelectedPreset] = useState<number | null>(10);
  const [customAmount, setCustomAmount] = useState<string>('10');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successDetails, setSuccessDetails] = useState<{
    id: string;
    amount: string | null;
    currency: string;
  } | null>(null);

  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const amountRef = useRef<string>('10.00');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const urlAmount = params.get('amount');
    if (urlAmount) {
      const num = parseFloat(urlAmount);
      if (Number.isFinite(num) && num >= 1 && num <= 10000) {
        setCustomAmount(String(num));
        setSelectedPreset(PRESET_AMOUNTS.includes(num) ? num : null);
      }
    }
  }, []);

  const parsedAmount = parseFloat(customAmount);
  const isValidAmount =
    Number.isFinite(parsedAmount) && parsedAmount >= 1 && parsedAmount <= 10000;

  useEffect(() => {
    if (isValidAmount) {
      amountRef.current = parsedAmount.toFixed(2);
    }
  }, [isValidAmount, parsedAmount]);

  const handlePresetClick = (amount: number) => {
    setSelectedPreset(amount);
    setCustomAmount(String(amount));
    setErrorMessage(null);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    const num = parseFloat(val);
    if (PRESET_AMOUNTS.includes(num)) {
      setSelectedPreset(num);
    } else {
      setSelectedPreset(null);
    }
    setErrorMessage(null);
  };

  if (successDetails) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" color="#10b981" />
        <h2 className="text-2xl font-bold text-foreground">JazakAllahu Khayran!</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you for your generous support
          {successDetails.amount
            ? ` of ${successDetails.currency} ${successDetails.amount}`
            : ''}
          .
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          Transaction Reference: <span className="font-mono">{successDetails.id}</span>
        </p>
        <button
          type="button"
          onClick={() => setSuccessDetails(null)}
          className="mt-6 rounded-xl bg-[#1e5e4a] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#174e3d]"
        >
          Make Another Contribution
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
          <Heart className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Choose Support Amount</h2>
          <p className="text-xs text-muted-foreground">
            100% voluntary contribution to keep Tilawah free &amp; ad-free
          </p>
        </div>
      </div>

      {/* Preset Amount Buttons */}
      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
        {PRESET_AMOUNTS.map((amt) => {
          const isActive = selectedPreset === amt;
          return (
            <button
              key={amt}
              type="button"
              onClick={() => handlePresetClick(amt)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-border bg-background text-foreground hover:border-emerald-500/50'
              }`}
            >
              ${amt}
            </button>
          );
        })}
      </div>

      {/* Custom Amount Input */}
      <div className="mt-4">
        <label
          htmlFor="custom-support-amount"
          className="mb-1.5 block text-xs font-medium text-muted-foreground"
        >
          Or enter a custom amount (USD)
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">
            $
          </span>
          <input
            id="custom-support-amount"
            type="number"
            min="1"
            max="10000"
            step="0.01"
            value={customAmount}
            onChange={handleCustomChange}
            placeholder="10.00"
            className="w-full rounded-xl border border-border bg-background py-2.5 pl-8 pr-4 text-sm font-semibold text-foreground outline-none transition focus:border-emerald-500"
          />
        </div>
        {!isValidAmount && (
          <p className="mt-1.5 text-xs text-red-500">
            Please enter an amount between $1.00 and $10,000.00.
          </p>
        )}
      </div>

      {errorMessage && (
        <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-500">
          {errorMessage}
        </div>
      )}

      {/* PayPal Buttons */}
      <div className="mt-6">
        {!clientId ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-600 dark:text-amber-400">
            PayPal is not configured yet. Add{' '}
            <code className="font-mono">NEXT_PUBLIC_PAYPAL_CLIENT_ID</code> and{' '}
            <code className="font-mono">PAYPAL_CLIENT_SECRET</code> to{' '}
            <code className="font-mono">.env.local</code>.
          </div>
        ) : (
          <PayPalProvider
            clientId={clientId}
            environment={
              process.env.NEXT_PUBLIC_PAYPAL_ENVIRONMENT === 'production'
                ? 'production'
                : 'sandbox'
            }
            pageType="checkout"
          >
            <div className={!isValidAmount ? 'pointer-events-none opacity-50' : ''}>
              <PayPalOneTimePaymentButton
                presentationMode="auto"
                disabled={!isValidAmount}
                createOrder={async () => {
                  setErrorMessage(null);
                  const res = await fetch('/api/paypal/create-order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      amount: amountRef.current,
                      currency: 'USD',
                    }),
                  });
                  const data = await res.json();
                  if (!res.ok || !data?.id) {
                    const msg = data?.error || 'Could not initiate PayPal checkout.';
                    setErrorMessage(msg);
                    throw new Error(msg);
                  }
                  return { orderId: data.id };
                }}
                onApprove={async (data: { orderId: string }) => {
                  setErrorMessage(null);
                  const res = await fetch('/api/paypal/capture-order', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ orderID: data.orderId }),
                  });
                  const result = await res.json();
                  if (!res.ok || result?.status !== 'COMPLETED') {
                    setErrorMessage(
                      result?.error || 'Payment could not be verified. Please contact support.'
                    );
                    return;
                  }
                  setSuccessDetails({
                    id: result.id,
                    amount: result.amount,
                    currency: result.currency || 'USD',
                  });
                }}
                onCancel={() => {
                  setErrorMessage('Payment was cancelled. No charge was made.');
                }}
                onError={() => {
                  setErrorMessage(
                    'An error occurred with PayPal. Please try again or check your amount.'
                  );
                }}
              />
            </div>
          </PayPalProvider>
        )}
      </div>

      {/* Security & Legal Footer */}
      <div className="mt-6 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-emerald-500" />
          <span>Encrypted &amp; processed securely by PayPal. We never store card details.</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>
            Contributions are voluntary. By proceeding, you agree to our{' '}
            <Link href="/terms" className="underline hover:text-foreground">
              Terms
            </Link>
            ,{' '}
            <Link href="/privacy" className="underline hover:text-foreground">
              Privacy Policy
            </Link>
            , and{' '}
            <Link href="/refund-policy" className="underline hover:text-foreground">
              Refund Policy
            </Link>
            .
          </span>
        </div>
      </div>
    </div>
  );
}

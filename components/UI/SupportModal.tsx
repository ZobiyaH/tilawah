/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, X } from "lucide-react";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CurrencyType = "INR" | "USD";

interface Tier {
  id: string;
  name: string;
  arabicSubtitle: string;
  amountINR: number;
  amountUSD: number;
  impact: string;
  popular?: boolean;
}

const TIERS: Tier[] = [
  {
    id: "seed",
    name: "Server Fuel",
    arabicSubtitle: "دعم الخادم",
    amountINR: 99,
    amountUSD: 2,
    impact: "Helps cover live AI speech recognition API and server uptime costs.",
  },
  {
    id: "patron",
    name: "Project Patron",
    arabicSubtitle: "رعاية المشروع",
    amountINR: 299,
    amountUSD: 5,
    impact: "Contributes toward cloud hosting, audio CDN bandwidth, and ongoing maintenance.",
    popular: true,
  },
  {
    id: "builder",
    name: "Pillar of Tilawah",
    arabicSubtitle: "دعم المطور",
    amountINR: 999,
    amountUSD: 15,
    impact: "Directly backs independent development to build new Surahs, Tajweed lessons, and features.",
  },
];

declare global {
  interface Window {
    Razorpay?: unknown;
  }
}

export default function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [mounted, setMounted] = useState(false);
  const [currency, setCurrency] = useState<CurrencyType>("INR");
  const [selectedTier, setSelectedTier] = useState<string>("patron");
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState<string>("");
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    // Detect location/currency preference if possible
    try {
      const internationalLink = process.env.NEXT_PUBLIC_INTERNATIONAL_DONATION_URL;
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (internationalLink && !tz.includes("Calcutta") && !tz.includes("Kolkata") && !tz.includes("India")) {
        setCurrency("USD");
      }
    } catch {
      // Default to INR
    }
  }, []);

  if (!mounted) return null;

  const currentTierObj = TIERS.find((t) => t.id === selectedTier);
  const finalAmount = customAmount
    ? Number(customAmount)
    : currency === "INR"
      ? currentTierObj?.amountINR || 299
      : currentTierObj?.amountUSD || 5;

  const handleSupport = async () => {
    setIsProcessing(true);
    setSuccessMessage(null);

    // If USD is selected, route to the PayPal /support page with the selected amount
    if (currency === "USD") {
      setIsProcessing(false);
      onClose();
      window.location.href = `/support?amount=${encodeURIComponent(String(finalAmount))}`;
      return;
    }

    // Create a verified server-side Razorpay order when API Key is configured
    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (rzpKey) {
      if (!window.Razorpay) {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);
        await new Promise((resolve) => {
          script.onload = resolve;
          script.onerror = resolve;
        });
      }

      if (window.Razorpay) {
        try {
          const orderRes = await fetch("/api/razorpay/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount: finalAmount }),
          });
          const orderData = await orderRes.json();

          if (!orderRes.ok || !orderData?.orderId) {
            throw new Error(orderData?.error || "Failed to create Razorpay order");
          }

          const options = {
            key: orderData.keyId || rzpKey,
            amount: orderData.amount,
            currency: orderData.currency || "INR",
            order_id: orderData.orderId,
            name: "Tilawah Project",
            description: `Gift / Support — ${currentTierObj?.name || "Developer Patronage"}`,
            image: "/icon.png",
            prefill: {
              name: isAnonymous ? "Anonymous Supporter" : donorName || "",
            },
            theme: {
              color: "#1e5e4a",
            },
            handler: async function (response: {
              razorpay_order_id: string;
              razorpay_payment_id: string;
              razorpay_signature: string;
            }) {
              try {
                const verifyRes = await fetch("/api/razorpay/verify-payment", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(response),
                });
                const verifyData = await verifyRes.json();
                if (!verifyRes.ok || !verifyData?.verified) {
                  setIsProcessing(false);
                  setSuccessMessage("Payment verification failed. Please contact support.");
                  return;
                }
                setIsProcessing(false);
                setSuccessMessage("جزاكم الله خيراً — Thank you for supporting Tilawah!");
                setTimeout(() => {
                  onClose();
                  setSuccessMessage(null);
                }, 3000);
              } catch {
                setIsProcessing(false);
                setSuccessMessage("Payment verification failed. Please contact support.");
              }
            },
            modal: {
              ondismiss: function () {
                setIsProcessing(false);
              },
            },
          };

          const RazorpayClass = window.Razorpay as any;
          const rzp = new RazorpayClass(options);
          rzp.open();
          return;
        } catch (err) {
          console.warn("Razorpay init error:", err);
        }
      }
    }

    // Direct 1-click fallback to your verified Razorpay.me link
    const razorpayMeUrl = process.env.NEXT_PUBLIC_RAZORPAY_ME_URL || "https://razorpay.me/@tilawahbyzobiyahussain";
    if (razorpayMeUrl) {
      const targetUrl = razorpayMeUrl.startsWith("http") ? razorpayMeUrl : `https://${razorpayMeUrl}`;
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      setIsProcessing(false);
      onClose();
      return;
    }

    // Graceful fallback if neither is available:
    setTimeout(() => {
      setIsProcessing(false);
      setSuccessMessage(
        "جزاكم الله خيراً — Thank you for your sincere intention to support Tilawah!"
      );
      setTimeout(() => {
        onClose();
        setSuccessMessage(null);
      }, 3500);
    }, 1000);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-[#120e09]/80 backdrop-blur-md z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 select-none overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="w-full max-w-2xl lg:max-w-3xl bg-[#faf6ee] dark:bg-zinc-950 rounded-2xl sm:rounded-3xl border-2 border-[#c8993c]/50 shadow-2xl overflow-hidden flex flex-col my-auto max-h-[96vh]"
          >
            {/* Header with Islamic Pattern & Dignity */}
            <div className="relative bg-gradient-to-br from-[#174e3d] via-[#1e5e4a] to-[#0f382a] text-white px-4 py-4 sm:px-6 sm:py-5 text-center border-b border-[#c8993c]/40 flex-shrink-0">
              <button
                onClick={onClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs flex items-center justify-center transition-colors border border-white/20"
                aria-label="Close"
              >
                ✕
              </button>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c8993c]/25 border border-[#e8c96a]/40 text-[#f7e3a3] text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest mb-2">
                <span>🎁 هدية ودعم للمطور · Gift &amp; Developer Support</span>
              </span>

              <h2 className="text-2xl sm:text-3xl font-amiri font-bold text-[#faf6ee] leading-tight tracking-wide">
                Support Tilawah &amp; Developer
              </h2>
              <p className="text-xs sm:text-[13px] text-emerald-100/90 max-w-md mx-auto mt-1.5 font-normal leading-relaxed tracking-wide">
                Help cover cloud hosting &amp; AI recognition costs, and support independent development to keep Tilawah accessible to everyone.
              </p>

              {/* Currency Selector (India vs Foreign) */}
              <div className="flex items-center justify-center gap-1 bg-black/25 p-0.5 sm:p-1 rounded-xl w-fit mx-auto mt-2.5 border border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("INR");
                    setCustomAmount("");
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${currency === "INR"
                    ? "bg-[#c8993c] text-white shadow"
                    : "text-zinc-300 hover:text-white"
                    }`}
                >
                  🇮🇳 INR (₹)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency("USD");
                    setCustomAmount("");
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${currency === "USD"
                    ? "bg-[#c8993c] text-white shadow"
                    : "text-zinc-300 hover:text-white"
                    }`}
                >
                  <span>Global / USD ($)</span>
                </button>
              </div>
            </div>

            {/* Modal Body: Compact & Zero Mobile Scrolling needed to reach custom amount */}
            <div className="p-3.5 sm:p-6 flex flex-col gap-3 sm:gap-4 overflow-y-auto">
              {/* Transparent Statement on Nature of Support */}
              <div className="bg-white/75 dark:bg-zinc-900/60 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl border border-[#C59B27]/20 border-l-2 border-l-[#C59B27]">
                <p
                  dir="rtl"
                  className="font-amiri font-bold text-[#0F5132] dark:text-emerald-400 text-base sm:text-lg leading-loose text-right"
                >
                  &ldquo;مَنْ صَنَعَ إِلَيْكُمْ مَعْرُوفًا فَكَافِئُوهُ&rdquo;
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed mt-0.5">
                  Contributions are voluntary gifts (Hadiyyah) supporting speech recognition servers, audio CDN, and independent maintenance.
                </p>
              </div>

              {/* Tiers Grid */}
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <label className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-widest textblack dark:text-zinc-500">
                  Select a Level of Support
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {TIERS.map((tier) => {
                    const isSelected = selectedTier === tier.id && !customAmount;
                    const displayAmt = currency === "INR" ? `₹${tier.amountINR}` : `$${tier.amountUSD}`;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          setSelectedTier(tier.id);
                          setCustomAmount("");
                        }}
                        className={`relative rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 border transition-all text-left flex flex-col justify-between cursor-pointer ${isSelected
                          ? "bg-white dark:bg-zinc-900 border-[#c8993c] ring-2 ring-[#c8993c]/30 shadow-md"
                          : "bg-white/60 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 hover:border-[#c8993c]/50"
                          }`}
                      >
                        {tier.popular && (
                          <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-black uppercase tracking-wider bg-[#c8993c] text-white shadow-xs">
                            Top
                          </span>
                        )}
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm sm:text-base font-black text-[#1e5e4a] dark:text-emerald-400">
                              {displayAmt}
                            </span>
                            <span className="font-amiri text-[10px] sm:text-xs font-bold text-[#c8993c] hidden sm:inline">
                              {tier.arabicSubtitle}
                            </span>
                          </div>
                          <h4 className="font-bold text-[10.5px] sm:text-xs text-zinc-900 dark:text-zinc-100 mt-0.5">
                            {tier.name}
                          </h4>
                        </div>
                        <p className="text-[9px] sm:text-[10.5px] text-zinc-500 mt-1 leading-snug line-clamp-2">
                          {tier.impact}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Amount Field */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <label className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-black dark:text-zinc-500">
                    Or Enter Any Custom Amount
                  </label>
                  {customAmount && (
                    <button
                      type="button"
                      onClick={() => setCustomAmount("")}
                      className="text-[9.5px] text-gold font-bold hover:underline"
                    >
                      Reset to Tiers
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-xs font-bold text-zinc-500">
                    {currency === "INR" ? "₹" : "$"}
                  </span>
                  <input
                    type="number"
                    min="1"
                    placeholder={currency === "INR" ? "Enter amount (e.g. 500)" : "Enter amount (e.g. 25)"}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full pl-7 pr-3 py-1.5 sm:py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900 text-xs font-bold text-zinc-800 dark:text-zinc-200 outline-none focus:border-[#c8993c]"
                  />
                </div>
              </div>

              {/* Donor Name & Anonymous Toggle */}
              <div className="flex flex-col gap-1.5 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <label className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Your Name (Optional)
                  </label>
                  <label className="flex items-center gap-1.5 text-[7.5px] sm:text-[10px] font-semibold text-zinc-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(e) => setIsAnonymous(e.target.checked)}
                      className="rounded accent-[#1e5e4a]"
                    />
                    <span>Give Anonymously</span>
                  </label>
                </div>
                {!isAnonymous && (
                  <input
                    type="text"
                    placeholder="Enter your name for dua & acknowledgment"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-3 py-1.5 sm:py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900 text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-[#c8993c]"
                  />
                )}
              </div>

              {/* Success Feedback Alert */}
              {successMessage && (
                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-xs font-bold text-emerald-800 dark:text-emerald-300 text-center animate-fade-in">
                  {successMessage}
                </div>
              )}

              {/* Support Button */}
              <div className="flex flex-col items-center gap-1.5 mt-0.5">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleSupport}
                  className="w-fit mx-auto py-3 sm:py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#1e5e4a] to-[#256c56] hover:from-[#174e3d] hover:to-[#1e5e4a] text-white font-bold text-xs sm:text-[10px] tracking-wider shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 border border-[#c8993c]/40 disabled:opacity-50"
                >
                  <span>
                    {isProcessing
                      ? "Connecting Securely..."
                      : `Send Gift (${currency === "INR" ? `₹${finalAmount}` : `$${finalAmount}`}) · Support Developer`}
                  </span>
                </button>

                <p className="text-[10.5px] sm:text-[11px] text-zinc-600 dark:text-zinc-400 text-center flex items-center justify-center gap-1.5">
                  <Lock className="h-3 w-3 text-[#0F5132] dark:text-emerald-400 flex-shrink-0" />
                  <span>
                    Secure checkout via {currency === "USD" ? "PayPal" : "Razorpay"} · Voluntary gift · Not 80G tax-exempt
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

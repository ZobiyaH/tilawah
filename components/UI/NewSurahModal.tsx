"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { SurahMetadata } from "../../types";

interface NewSurahModalProps {
  surah?: SurahMetadata | null;
  surahs?: SurahMetadata[];
  isOpen: boolean;
  onClose: () => void;
}

export default function NewSurahModal({
  surah,
  surahs,
  isOpen,
  onClose,
}: NewSurahModalProps) {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const items = surahs && surahs.length > 0 ? surahs : surah ? [surah] : [];

  if (!mounted || items.length === 0) return null;

  const handleStartReciting = (targetSurah: SurahMetadata) => {
    onClose();
    router.push(`/recite/${targetSurah.id}`);
  };

  const isMulti = items.length > 1;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-[#1a1208]/75 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="w-full max-w-lg bg-[#faf6ee] rounded-3xl border-2 border-[#c8993c]/50 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Top Banner */}
            <div className="bg-gradient-to-r from-[#174e3d] via-[#1e5e4a] to-[#256c56] text-white px-6 py-6 text-center relative border-b border-[#c8993c]/30">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm flex items-center justify-center transition-colors border border-white/20"
                aria-label="Close"
              >
                ✕
              </button>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#c8993c]/20 border border-[#e8c96a]/40 text-[#e8c96a] text-xs font-black uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-[#e8c96a] animate-ping inline-block"></span>
                <span>{isMulti ? `${items.length} New Surahs Available` : "New Surah Available"}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-amiri font-bold text-[#faf6ee] leading-tight">
                {isMulti ? "سور جديدة مضافة" : items[0].name}
              </h2>
              <p className="text-xs md:text-sm font-semibold tracking-wider text-[#e8c96a] uppercase mt-1">
                {isMulti ? "New additions ready to recite" : `Surah ${items[0].englishName}`}
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-4 overflow-y-auto">
              <p className="text-sm text-zinc-700 leading-relaxed font-medium text-center">
                {isMulti
                  ? "The following new Surahs have been added since your last visit. Choose one to start reciting with live speech & Tajweed feedback:"
                  : `${items[0].englishName} is now ready for practice with real-time speech verification, Qari recitation, and automatic Tajweed guidance.`}
              </p>

              {/* Surah List */}
              <div className="flex flex-col gap-3">
                {items.map((s) => (
                  <div
                    key={s.id}
                    className="bg-white/90 dark:bg-zinc-800/40 p-4 rounded-2xl border border-[#c8993c]/30 shadow-sm flex items-center justify-between gap-4 hover:border-[#c8993c] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#1e5e4a]/10 text-[#1e5e4a] font-bold text-xs flex items-center justify-center font-mono border border-[#1e5e4a]/20">
                        #{s.number}
                      </span>
                      <div className="text-left">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-sm text-zinc-900">{s.englishName}</h4>
                          <span className="font-amiri font-bold text-sm text-[#1e5e4a]">({s.name})</span>
                        </div>
                        <p className="text-[11px] text-zinc-500 font-medium">
                          {s.totalAyat} Verses • Tajweed Active
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleStartReciting(s)}
                      className="py-2 px-3.5 rounded-xl bg-gradient-to-r from-[#1e5e4a] to-[#256c56] hover:from-[#174e3d] hover:to-[#1e5e4a] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm hover:shadow flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
                    >
                      <span>Recite</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Close Button */}
              <div className="flex flex-col gap-2 mt-2">
                <button
                  onClick={onClose}
                  className="w-full py-2.5 px-4 rounded-2xl text-zinc-500 hover:text-zinc-800 text-xs font-bold transition-colors cursor-pointer text-center"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}


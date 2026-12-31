'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Volume2, Sparkles, CheckCircle2, Pause } from 'lucide-react';

interface WordItem {
  arabic: string;
  transliteration: string;
  tajweedTip: string;
  status: 'correct' | 'focus';
}

const SAMPLE_WORDS: WordItem[] = [
  {
    arabic: 'الْحَمْدُ',
    transliteration: 'Al-ḥamdu',
    tajweedTip: 'Clear Lam Qamariyyah (الْ) and crisp Haa (ح) from the middle throat.',
    status: 'correct',
  },
  {
    arabic: 'لِلَّهِ',
    transliteration: 'lillāhi',
    tajweedTip: 'Light Lam (ل) because it is preceded by a Kasrah.',
    status: 'correct',
  },
  {
    arabic: 'رَبِّ',
    transliteration: 'Rabbi',
    tajweedTip: 'Heavy Raa (رَ) with Fathah, followed by a doubled Baa (بِّ).',
    status: 'focus',
  },
  {
    arabic: 'الْعَالَمِينَ',
    transliteration: 'al-ʿālamīn',
    tajweedTip: 'Hold Madd \'Arid lis-Sukun for 2–4–6 counts on the ending.',
    status: 'correct',
  },
];

export default function HeroPreviewCard() {
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (isPlayingAudio && audioRef.current) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(
        'https://cdn.islamic.network/quran/audio/128/ar.alafasy/2.mp3'
      );
      audioRef.current.ontimeupdate = () => {
        const audio = audioRef.current;
        if (!audio || !audio.duration) return;
        const progress = audio.currentTime / audio.duration;
        if (progress < 0.25) setSelectedIdx(0);
        else if (progress < 0.5) setSelectedIdx(1);
        else if (progress < 0.72) setSelectedIdx(2);
        else setSelectedIdx(3);
      };
      audioRef.current.onended = () => setIsPlayingAudio(false);
      audioRef.current.onerror = () => setIsPlayingAudio(false);
    }

    audioRef.current.currentTime = 0;
    audioRef.current.play().then(() => setIsPlayingAudio(true)).catch(() => setIsPlayingAudio(false));
  };

  const activeWord = SAMPLE_WORDS[selectedIdx];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-md mx-auto lg:max-w-none rounded-3xl bg-white/95 dark:bg-zinc-900/95 border border-[#c8993c]/35 shadow-xl backdrop-blur-xl p-4 sm:p-5 text-left"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#c8993c]/20 pb-2.5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#c8993c]">
            Live Preview · Al-Fātiḥah (1:2)
          </span>
          <h3 className="text-sm font-bold text-[#1a1208] dark:text-zinc-100 mt-0.5">
            Tap any word for Tajweed feedback
          </h3>
        </div>
      </div>

      {/* Interactive Arabic Ayah */}
      <div
        dir="rtl"
        className="my-3.5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-3 px-2.5 rounded-2xl bg-[#faf6ee] dark:bg-zinc-950 border border-[#c8993c]/20"
      >
        {SAMPLE_WORDS.map((word, idx) => {
          const isActive = selectedIdx === idx;
          return (
            <button
              key={word.arabic}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`font-amiri text-2xl sm:text-[26px] px-3 py-1 rounded-xl transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#1e5e4a] text-white shadow-sm ring-2 ring-[#c8993c]/40'
                  : 'text-[#1a1208] dark:text-zinc-100 hover:bg-[#c8993c]/15'
              }`}
            >
              {word.arabic}
            </button>
          );
        })}
      </div>

      {/* Active Word Feedback (fixed min-height prevents layout shift) */}
      <div className="rounded-2xl bg-[#1e5e4a]/5 dark:bg-[#1e5e4a]/15 border border-[#1e5e4a]/15 p-3.5 min-h-[88px] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {activeWord.status === 'correct' ? (
              <CheckCircle2 className="h-4 w-4 text-[#1e5e4a] flex-shrink-0" />
            ) : (
              <Sparkles className="h-4 w-4 text-[#c8993c] flex-shrink-0" />
            )}
            <span className="text-xs font-bold text-[#1e5e4a] dark:text-emerald-400">
              {activeWord.transliteration}
            </span>
          </div>
          <button
            type="button"
            onClick={toggleAudio}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-[#c8993c]/30 text-[10px] font-bold text-[#1e5e4a] dark:text-emerald-300 hover:bg-[#faf6ee] transition cursor-pointer flex-shrink-0"
          >
            {isPlayingAudio ? (
              <Pause className="h-3 w-3 text-[#c8993c]" />
            ) : (
              <Volume2 className="h-3 w-3 text-[#c8993c]" />
            )}
            <span>{isPlayingAudio ? 'Pause Qari' : 'Play Qari'}</span>
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={activeWord.arabic}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="text-xs text-zinc-700 dark:text-zinc-300 mt-1.5 leading-relaxed"
          >
            {activeWord.tajweedTip}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div className="mt-3.5 pt-3 border-t border-[#c8993c]/15 flex items-center justify-between gap-2.5 text-[11px]">
        <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-medium min-w-0">
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#1e5e4a]/10 text-[#1e5e4a]">
            <Mic className="h-3.5 w-3.5" />
          </span>
          <span className="leading-snug">
            Recite with your mic on the full page for live checking
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-3.5 w-3.5 flex-shrink-0 text-[#c8993c]"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </div>
        <Link
          href="/recite"
          className="px-3 py-1.5 rounded-full bg-[#1e5e4a] text-white font-bold hover:bg-[#164738] transition flex-shrink-0"
        >
          Open Full Reciter
        </Link>
      </div>
    </motion.div>
  );
}

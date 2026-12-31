'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Mic, Volume2, Sparkles, CheckCircle2, Pause } from 'lucide-react';

interface WordItem {
  arabic: string;
  transliteration: string;
  tajweedTip: string;
  status: 'correct' | 'focus';
}

const BISMILLAH_WORDS: WordItem[] = [
  {
    arabic: 'بِسْمِ',
    transliteration: 'Bismi',
    tajweedTip: 'Crisp Kasrah on Baa (بِ) and soft Seen (سْ) with gentle airflow.',
    status: 'correct',
  },
  {
    arabic: 'اللَّهِ',
    transliteration: 'Allāhi',
    tajweedTip: 'Light Lam (ل) in Allah because it is preceded by a Kasrah.',
    status: 'focus',
  },
  {
    arabic: 'الرَّحْمَٰنِ',
    transliteration: 'Ar-Raḥmāni',
    tajweedTip: 'Heavy Raa (رَّ) with Shaddah and crisp Haa (حْ) from mid-throat.',
    status: 'correct',
  },
  {
    arabic: 'الرَّحِيمِ',
    transliteration: 'Ar-Raḥīm',
    tajweedTip: 'Hold Madd \'Arid lis-Sukun for 2–4–6 counts on the ending.',
    status: 'correct',
  },
];

const FATIHAH_WORDS: WordItem[] = [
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
  const [isDemoLooping, setIsDemoLooping] = useState<boolean>(true);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [canTilt, setCanTilt] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(finePointer && !reducedMotion);
  }, []);

  useEffect(() => {
    if (!isDemoLooping) return;
    const timer = setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % BISMILLAH_WORDS.length);
    }, 1200);
    return () => clearInterval(timer);
  }, [isDemoLooping]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const stopDemo = () => {
    if (isDemoLooping) {
      setIsDemoLooping(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const tiltY = Math.max(-3, Math.min(3, (px - 0.5) * 6));
    const tiltX = Math.max(-3, Math.min(3, (0.5 - py) * 6));
    rawRotateX.set(tiltX);
    rawRotateY.set(tiltY);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const toggleAudio = () => {
    stopDemo();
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

  const words = isDemoLooping ? BISMILLAH_WORDS : FATIHAH_WORDS;
  const activeWord = words[selectedIdx] || words[0];

  return (
    <div style={{ perspective: '1000px' }} className="w-full max-w-md mx-auto lg:max-w-none">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={canTilt ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative overflow-hidden w-full rounded-3xl bg-[#FAF8F3] dark:bg-zinc-900/95 border border-[#C59B27]/35 shadow-[0_18px_45px_-18px_rgba(15,81,50,0.22),0_8px_24px_-12px_rgba(197,155,39,0.18)] backdrop-blur-xl p-4 sm:p-5 text-left"
      >
        {/* Full-card soft gradient sweeping from top-right */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,155,39,0.18)_0%,rgba(15,81,50,0.06)_50%,transparent_85%)]" />

        {/* Top Bar */}
        <div className="relative flex items-center justify-between border-b border-[#C59B27]/20 pb-2.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C59B27]">
              {isDemoLooping ? 'Live Demo · Bismillah' : 'Live Preview · Al-Fātiḥah (1:2)'}
            </span>
            <h3 className="text-sm font-bold text-[#1a1208] dark:text-zinc-100 mt-0.5">
              Tap any word for Tajweed feedback
            </h3>
          </div>
        </div>

        {/* Interactive Arabic Ayah */}
        <div
          dir="rtl"
          className="relative my-3.5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 py-3 px-2.5 rounded-2xl bg-white/80 dark:bg-zinc-950 border border-[#C59B27]/20"
        >
          {words.map((word, idx) => {
            const isActive = selectedIdx === idx;
            return (
              <button
                key={word.arabic}
                type="button"
                onMouseEnter={stopDemo}
                onFocus={stopDemo}
                onClick={() => {
                  stopDemo();
                  setSelectedIdx(idx);
                }}
                className={`font-amiri text-2xl sm:text-[26px] px-3 py-1 rounded-xl transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-[#0F5132] text-white shadow-sm ring-2 ring-[#C59B27]/40'
                    : 'text-[#1a1208] dark:text-zinc-100 hover:bg-[#C59B27]/15'
                }`}
              >
                {word.arabic}
              </button>
            );
          })}
        </div>

        {/* Active Word Feedback (fixed min-height prevents layout shift) */}
        <div className="relative rounded-2xl bg-[#0F5132]/5 dark:bg-[#0F5132]/15 border border-[#0F5132]/15 p-3.5 min-h-[88px] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {activeWord.status === 'correct' ? (
                <CheckCircle2 className="h-4 w-4 text-[#0F5132] flex-shrink-0" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#C59B27] flex-shrink-0" />
              )}
              <span className="text-xs font-bold text-[#0F5132] dark:text-emerald-400">
                {activeWord.transliteration}
              </span>
            </div>
            <button
              type="button"
              onClick={toggleAudio}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-[#C59B27]/30 text-[10px] font-bold text-[#0F5132] dark:text-emerald-300 hover:bg-[#FAF8F3] transition cursor-pointer flex-shrink-0"
            >
              {isPlayingAudio ? (
                <Pause className="h-3 w-3 text-[#C59B27]" />
              ) : (
                <Volume2 className="h-3 w-3 text-[#C59B27]" />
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
        <div className="relative mt-3.5 pt-3 border-t border-[#C59B27]/15 flex items-center justify-between gap-2.5 text-[11px]">
          <div className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400 font-medium min-w-0">
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#0F5132]/10 text-[#0F5132]">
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
              className="h-3.5 w-3.5 flex-shrink-0 text-[#C59B27]"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </div>
          <Link
            href="/recite"
            className="px-3 py-1.5 rounded-full bg-[#0F5132] text-white font-bold hover:bg-[#14532D] transition flex-shrink-0"
          >
            Open Full Reciter
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

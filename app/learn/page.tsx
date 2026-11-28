"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import BottomNav from "@/components/Layout/BottomNav";
import SupportModal from "@/components/UI/SupportModal";
import { EmailCapture } from "@/components/email/EmailCapture";
import { getLearningProgress, LearningProgressRecord, checkNextDayReturn } from "@/lib/progress";

export default function LearnPage() {
  const [progress, setProgress] = useState<LearningProgressRecord[]>([]);
  const [surahCount, setSurahCount] = useState(0);
  const [knowsBasics, setKnowsBasics] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  useEffect(() => {
    setProgress(getLearningProgress());

    if (typeof window !== "undefined") {
      const storedBasics = localStorage.getItem("tilawa_knows_basics");
      if (storedBasics === "true") {
        setKnowsBasics(true);
      }

      const savedSessions = localStorage.getItem("tilawa_sessions");
      if (savedSessions) {
        try {
          const parsed = JSON.parse(savedSessions);
          const uniqueSurahs = new Set(
            parsed.map((s: { surahId: string }) => s.surahId)
          );
          setSurahCount(uniqueSurahs.size);
        } catch {
          // ignore
        }
      }

      // Check next-day return Moment B
      if (checkNextDayReturn()) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("open-email-capture", { detail: { moment: "MomentB" } }));
        }, 1500);
      }
    }
  }, []);

  // Completion metrics
  const lettersCompleted = progress.filter((p) => p.track === "letters" && p.completed).length;
  const harakatCompleted = progress.filter((p) => p.track === "harakat" && p.completed).length;
  const joiningCompleted = progress.filter((p) => p.track === "joining" && p.completed).length;
  const rulesCompleted = progress.filter((p) => p.track === "tajweed" && p.completed).length;

  const stage1Done = lettersCompleted === 28;
  const stage2Done = harakatCompleted === 10;
  const stage3Done = joiningCompleted === 8;
  const stage4Done = rulesCompleted === 12;
  const stage5Done = surahCount > 0;

  // Active stage determination
  let activeStage = 1;
  if (!stage1Done) activeStage = 1;
  else if (!stage2Done) activeStage = 2;
  else if (!stage3Done) activeStage = 3;
  else if (!stage4Done) activeStage = 4;
  else activeStage = 5;

  // Dynamic learning summary
  const getWeeklySummary = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recent = progress.filter(
      (p) => p.completed && p.last_practiced && new Date(p.last_practiced) >= oneWeekAgo
    );
    const letters = recent.filter((p) => p.track === "letters").length;
    const rules = recent.filter((p) => p.track === "tajweed").length;
    const harakat = recent.filter((p) => p.track === "harakat").length;
    const joining = recent.filter((p) => p.track === "joining").length;

    const parts = [];
    if (letters > 0) parts.push(`${letters} new letter${letters > 1 ? "s" : ""}`);
    if (harakat > 0) parts.push(`${harakat} vowel mark${harakat > 1 ? "s" : ""}`);
    if (joining > 0) parts.push(`${joining} joining lesson${joining > 1 ? "s" : ""}`);
    if (rules > 0) parts.push(`${rules} Tajweed rule${rules > 1 ? "s" : ""}`);

    if (parts.length === 0) {
      return knowsBasics
        ? "All roadmap stages are unlocked for you. Select any stage below to start learning."
        : "Start with Stage 1 below to master the Arabic alphabet with authentic Qari audio.";
    }

    let progressText = "";
    if (activeStage === 1) {
      const pct = Math.round((lettersCompleted / 28) * 100);
      progressText = ` · You are ${pct}% through Stage 1`;
    }

    return `Recent progress: ${parts.join(" · ")}${progressText}. Keep practicing!`;
  };

  const STAGES = [
    {
      id: 1,
      badge: "أ",
      title: "Stage 1 - The Alphabet",
      subtitle: "Arabic Alphabet",
      desc: "Learn the 28 letters, their sounds, and isolated & joined written forms.",
      progressText: `${lettersCompleted} of 28 letters learned`,
      url: "/learn/arabic-letters",
      isCompleted: stage1Done,
      isActive: activeStage === 1,
      isLocked: false
    },
    {
      id: 2,
      badge: "بَ",
      title: "Stage 2 - Vowel Marks",
      subtitle: "Harakat & Short Vowels",
      desc: "Master Fatha, Kasra, Damma, and silent Sukoon marks with sound.",
      progressText: (knowsBasics || stage1Done)
        ? `${harakatCompleted} of 10 vowels learned`
        : "Locked - Complete Stage 1",
      url: "/learn/harakat",
      isCompleted: stage2Done,
      isActive: activeStage === 2,
      isLocked: knowsBasics ? false : !stage1Done
    },
    {
      id: 3,
      badge: "ـبـ",
      title: "Stage 3 - Joining Letters",
      subtitle: "Connecting Forms",
      desc: "Connect letters together step-by-step to form Quranic words visually.",
      progressText: (knowsBasics || stage2Done)
        ? `${joiningCompleted} of 8 joining lessons completed`
        : "Locked - Complete Stage 2",
      url: "/learn/joining",
      isCompleted: stage3Done,
      isActive: activeStage === 3,
      isLocked: knowsBasics ? false : !stage2Done
    },
    {
      id: 4,
      badge: "تجويد",
      title: "Stage 4 - Tajweed Rules",
      subtitle: "Essential Rules",
      desc: "Master stretching (Madd), nasal humming (Ghunna), and Qalqala.",
      progressText: (knowsBasics || stage3Done)
        ? `${rulesCompleted} of 12 rules learned`
        : "Locked - Complete Stage 3",
      url: "/learn/tajweed",
      isCompleted: stage4Done,
      isActive: activeStage === 4,
      isLocked: knowsBasics ? false : !stage3Done
    },
    {
      id: 5,
      badge: "كَلِمَة",
      title: "Stage 5 - Essential Words",
      subtitle: "50 Most Common Words",
      desc: "Learn and practice the 50 most common words and phrases in the Quran with real Qari audio.",
      progressText: (knowsBasics || stage4Done)
        ? "Practice anytime"
        : "Locked - Complete Stage 4",
      url: "/learn/common-words",
      isCompleted: false,
      isActive: activeStage === 5,
      isLocked: knowsBasics ? false : !stage4Done
    },
    {
      id: 6,
      badge: "الفاتحة",
      title: "Stage 6 - Recite Surahs",
      subtitle: "Surah Practice",
      desc: "Apply rules to short Surahs, starting with Surah Al-Fatiha.",
      progressText: (knowsBasics || stage4Done)
        ? `${surahCount} of 10 Surahs completed`
        : "Locked - Complete Stage 4",
      url: "/learn/short-surahs",
      isCompleted: stage5Done,
      isActive: activeStage === 5,
      isLocked: knowsBasics ? false : !stage4Done
    }
  ];

  return (
    <div className="min-h-screen flex flex-col pb-28 md:pb-16 relative bg-[#faf6ee] dark:bg-zinc-950 text-[#1a1208] dark:text-zinc-100 transition-colors duration-200">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-3 sm:px-6 pt-3 pb-8 sm:py-6 flex flex-col gap-3 sm:gap-4 relative z-10">
        
        {/* Top Mini Support Action: Keep Learning Free */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#174e3d]/10 via-[#c8993c]/15 to-[#174e3d]/10 border border-[#c8993c]/30 rounded-xl sm:rounded-2xl px-3 py-2 sm:px-5 sm:py-2.5 shadow-xs">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="text-sm sm:text-base">🤍</span>
            <div className="flex flex-col">
              <span className="text-[11px] sm:text-xs font-bold text-[#1e5e4a] dark:text-[#f7e3a3]">
                Help Keep Quran Education Free for Everyone
              </span>
              <span className="text-[9px] sm:text-[10.5px] text-zinc-500 dark:text-zinc-400">
                Support the independent developer and cover AI server &amp; hosting costs.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSupportModalOpen(true)}
            className="px-3 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-[#1e5e4a] to-[#256c56] hover:from-[#174e3d] hover:to-[#1e5e4a] text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all shadow-xs flex-shrink-0 cursor-pointer active:scale-95"
          >
            Support ➔
          </button>
        </div>

        {/* Compact Hub Header */}
        <div className="text-center flex flex-col items-center gap-0.5 sm:gap-1 max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1a1208] dark:text-zinc-100 tracking-tight font-amiri leading-tight">
            Your Learning Journey
          </h2>
          <p className="text-[10px] sm:text-xs text-[#6b7280] dark:text-zinc-400 font-bold uppercase tracking-wider">
            {knowsBasics
              ? "All 5 stages unlocked for your practice"
              : "Master Tajweed step-by-step from alphabet to full Surahs"}
          </p>
        </div>

        {/* Compact Dynamic Learning Mode Summary */}
        <div className="card border-l-4 border-l-[#c8993c] bg-white dark:bg-zinc-900 px-3.5 py-2 sm:p-3 shadow-xs text-xs font-medium text-[#1a1208]/80 dark:text-zinc-300 max-w-4xl mx-auto w-full rounded-xl sm:rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <strong className="text-[9.5px] text-[#c8993c] uppercase tracking-widest font-bold">
              Status:
            </strong>
            <span className="text-[10px] font-bold text-[#1e5e4a] dark:text-emerald-400 bg-[#1e5e4a]/10 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
              {knowsBasics ? "All Unlocked" : "Sequential"}
            </span>
          </div>
          <p className="text-[10.5px] sm:text-xs text-[#6b7280] dark:text-zinc-400 font-medium truncate sm:whitespace-normal">
            {getWeeklySummary()}
          </p>
        </div>

        {/* 6-Stage Grid Layout - Immediate Above-The-Fold Visibility */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 mt-0.5">
          {STAGES.map((stage) => {
            const isSelectable = !stage.isLocked;

            return (
              <div
                key={stage.id}
                className={`card p-2.5 sm:p-3 bg-white dark:bg-zinc-900 border rounded-xl sm:rounded-2xl flex flex-col items-center justify-between text-center h-full gap-1.5 sm:gap-2 transition-all duration-200 overflow-hidden ${
                  stage.isActive
                    ? "border-[#c8993c] shadow-md ring-2 ring-[#c8993c]/20"
                    : stage.isCompleted
                    ? "border-[#1e5e4a]/40 bg-white dark:bg-zinc-900"
                    : stage.isLocked
                    ? "border-zinc-200 opacity-55 bg-zinc-50/50 dark:bg-zinc-900/50 dark:border-zinc-800"
                    : "border-zinc-200 dark:border-zinc-800 hover:border-[#c8993c]/50 hover:shadow-sm"
                }`}
              >
                {/* Badge + Number Row */}
                <div className="flex items-center justify-between w-full">
                  <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs shadow-sm flex-shrink-0 ${
                    stage.isCompleted
                      ? "bg-[#1e5e4a] text-white"
                      : stage.isActive
                      ? "bg-[#c8993c] text-white"
                      : "bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                  }`}>
                    {stage.isCompleted ? "✓" : stage.id}
                  </span>
                  <div className="font-amiri text-lg sm:text-2xl font-bold text-[#c8993c] leading-none">
                    {stage.badge}
                  </div>
                </div>

                {/* Stage Label + Title */}
                <div className="w-full text-center">
                  <span className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider text-zinc-400 block leading-none mb-0.5">
                    Stage {stage.id}
                  </span>
                  <h3 className="text-[11px] sm:text-xs font-bold text-[#1a1208] dark:text-zinc-100 leading-tight">
                    {stage.subtitle}
                  </h3>
                </div>

                {/* Progress Text */}
                <span className="text-[9px] sm:text-[10px] font-semibold text-[#1e5e4a] dark:text-emerald-400 leading-tight px-0.5 text-center">
                  {stage.progressText}
                </span>

                {/* CTA Button */}
                {isSelectable ? (
                  <Link
                    href={stage.url}
                    className={`w-full flex items-center justify-center font-bold text-[9px] sm:text-[10px] uppercase tracking-wider rounded-lg py-1.5 sm:py-2 transition-all ${
                      stage.isActive
                        ? "bg-[#c8993c] text-white hover:bg-[#b8882e] border border-[#c8993c]"
                        : "bg-[#1e5e4a] text-white hover:bg-[#154536] border border-[#1e5e4a]"
                    }`}
                  >
                    {stage.isActive ? "▶ Start" : "Open"}
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full flex items-center justify-center font-bold text-[9px] sm:text-[10px] uppercase tracking-wider rounded-lg py-1.5 sm:py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed border border-zinc-200 dark:border-zinc-700"
                  >
                    🔒 Locked
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact Notify / Email Progress Save Banner (Non-disruptive, full-width at bottom of stages) */}
        <div className="max-w-2xl mx-auto w-full mt-2">
          <div className="bg-white/80 dark:bg-zinc-900/80 border border-[#c8993c]/25 rounded-2xl p-4 shadow-xs">
            <EmailCapture
              variant="inline"
              source="learn_page_compact"
              heading="Save your lesson progress"
              subheading="Get notified when new stages, Tajweed lessons, and audio guides release."
            />
          </div>
        </div>

      </main>

      <BottomNav />
      <SupportModal
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
      />
    </div>
  );
}

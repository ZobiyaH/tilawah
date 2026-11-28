"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ALL_SURAHS } from "../../lib/quran/surahs";
import { SessionResult, SurahMetadata } from "../../types";
import Header from "../../components/Layout/Header";
import { motion } from "framer-motion";
import SettingsDrawer from "../../components/UI/SettingsDrawer";
import BottomNav from "../../components/Layout/BottomNav";
import NewSurahModal from "../../components/UI/NewSurahModal";
import SupportModal from "../../components/UI/SupportModal";

import { checkNextDayReturn } from "../../lib/progress";

export default function DashboardPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [hasSessions, setHasSessions] = useState(false);
  const [showRoadmap, setShowRoadmap] = useState(false);
  const [newSurahsList, setNewSurahsList] = useState<SurahMetadata[]>([]);
  const [bookmarkedSurahs, setBookmarkedSurahs] = useState<Record<string, boolean>>({});
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  const isSurahNew = (surah: SurahMetadata): boolean => {
    if (surah.id === "98" || surah.id === "108" || surah.id === "110") return true; // Explicitly active for newly added Surahs
    if (!surah.addedAt) return false;
    const addedTime = new Date(surah.addedAt).getTime();
    const now = Date.now();
    const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
    return now >= (addedTime - 86400000) && (now - addedTime < SEVEN_DAYS_MS);
  };

  const handleCloseNewSurahModal = () => {
    newSurahsList.forEach((s) => {
      localStorage.setItem(`tilawah_seen_new_surah_${s.id}`, "true");
    });
    setNewSurahsList([]);
  };
  const [notifiedSurahs, setNotifiedSurahs] = useState<Record<string, boolean>>({});
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [stats, setStats] = useState({
    avgAccuracy: 0,
    avgTajweed: 0,
    avgFluency: 0,
    totalAyatRecited: 0,
  });

  // Calculate average stats from saved sessions and initialize votes/notifications
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("tilawa_sessions");
      if (saved) {
        try {
          const sessions: SessionResult[] = JSON.parse(saved);
          if (sessions.length > 0) {
            setHasSessions(true);
            const sumAcc = sessions.reduce((acc, s) => acc + s.accuracy, 0);
            const sumTaj = sessions.reduce((acc, s) => acc + s.tajweed, 0);
            const sumFlu = sessions.reduce((acc, s) => acc + s.fluency, 0);
            const sumWords = sessions.reduce((acc, s) => acc + s.totalWords, 0);

            setStats({
              avgAccuracy: Math.round(sumAcc / sessions.length),
              avgTajweed: Math.round(sumTaj / sessions.length),
              avgFluency: Math.round(sumFlu / sessions.length),
              totalAyatRecited: sumWords,
            });
          }
        } catch (e) {
          console.warn("Failed to parse sessions stats:", e);
        }
      }

      // Load notification state
      const savedNotifications = localStorage.getItem("tilawah_notified_surahs");
      if (savedNotifications) {
        try {
          setNotifiedSurahs(JSON.parse(savedNotifications));
        } catch {
          // Ignore
        }
      }

      // Load bookmarks state
      const savedBookmarks = localStorage.getItem("tilawah_bookmarked_surahs");
      if (savedBookmarks) {
        try {
          setBookmarkedSurahs(JSON.parse(savedBookmarks));
        } catch {
          // Ignore
        }
      }

      // Load votes state
      const savedVotes = localStorage.getItem("tilawah_surah_votes");
      const defaultVotes: Record<string, number> = {
        "2": 142, // Al-Baqarah
        "18": 98,  // Al-Kahf
        "12": 76,  // Yusuf
        "19": 64,  // Maryam
        "56": 53,  // Al-Waqi'ah
      };
      if (savedVotes) {
        try {
          const parsedVotes = JSON.parse(savedVotes);
          setVotes({ ...defaultVotes, ...parsedVotes });
        } catch {
          setVotes(defaultVotes);
        }
      } else {
        localStorage.setItem("tilawah_surah_votes", JSON.stringify(defaultVotes));
        setVotes(defaultVotes);
      }

      // Check for all newly added surahs since user's last visit to show popup at once
      const unseenNewSurahs = ALL_SURAHS.filter(
        (s) => s.isImplemented && isSurahNew(s) && !localStorage.getItem(`tilawah_seen_new_surah_${s.id}`)
      );
      if (unseenNewSurahs.length > 0) {
        setTimeout(() => {
          setNewSurahsList(unseenNewSurahs);
        }, 800);
      }

      // Check next-day return Moment B
      if (checkNextDayReturn()) {
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent("open-email-capture", { detail: { moment: "MomentB" } }));
        }, 1500);
      }
    }
  }, []);

  const handleNotifyMe = (surahId: string) => {
    const newNotifications = { ...notifiedSurahs, [surahId]: true };
    setNotifiedSurahs(newNotifications);
    localStorage.setItem("tilawah_notified_surahs", JSON.stringify(newNotifications));

    const newVotes = { ...votes, [surahId]: (votes[surahId] || 0) + 1 };
    setVotes(newVotes);
    localStorage.setItem("tilawah_surah_votes", JSON.stringify(newVotes));
  };

  const handleToggleBookmark = (surahId: string) => {
    const nextState = { ...bookmarkedSurahs, [surahId]: !bookmarkedSurahs[surahId] };
    setBookmarkedSurahs(nextState);
    localStorage.setItem("tilawah_bookmarked_surahs", JSON.stringify(nextState));
  };

  const filteredSurahs = ALL_SURAHS.filter(
    (s) =>
      s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.includes(searchQuery)
  );

  const availableNow = filteredSurahs.filter(s => s.isImplemented);
  const comingThisMonth = filteredSurahs.filter(s => !s.isImplemented && s.number >= 2 && s.number <= 15);
  const roadmap = filteredSurahs.filter(s => !s.isImplemented && (s.number < 2 || s.number > 15));

  const topRequested = ALL_SURAHS
    .filter(s => !s.isImplemented)
    .map(s => ({
      ...s,
      voteCount: votes[s.id] || (s.id === "2" ? 142 : s.id === "18" ? 98 : s.id === "12" ? 76 : s.id === "19" ? 64 : s.id === "56" ? 53 : 0)
    }))
    .sort((a, b) => b.voteCount - a.voteCount)
    .slice(0, 5);

  const toArabicNum = (num: number) => {
    const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    return String(num)
      .split("")
      .map((d) => arabicDigits[Number(d)] || d)
      .join("");
  };

  const renderSurahCard = (surah: SurahMetadata) => {
    const arabicNum = toArabicNum(surah.number);
    const hasNotified = notifiedSurahs[surah.id];
    const isNew = isSurahNew(surah);
    const isBookmarked = Boolean(bookmarkedSurahs[surah.id]);

    return (
      <div
        onClick={() => {
          if (surah.isImplemented) {
            router.push(`/recite/${surah.id}`);
          }
        }}
        className={`relative rounded-2xl sm:rounded-3xl p-3 sm:p-5 border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between overflow-hidden min-h-[160px] sm:min-h-[175px] ${
            surah.isImplemented
            ? "bg-white/90 dark:bg-zinc-800/40 border-[#c8993c]/30 hover:border-[#c8993c]/70 hover:shadow-md cursor-pointer"
            : "bg-zinc-100/60 dark:bg-zinc-800/20 border-zinc-200 dark:border-zinc-800"
        }`}
      >
        {isNew && (
          <span className="absolute top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider bg-[#1E5E4A] text-white shadow-sm ring-2 ring-[#1E5E4A]/30 flex items-center gap-1 z-20 pointer-events-none select-none">
            New
          </span>
        )}

        {/* Top Row: Surah Number (Left) & Arabic Numeral (Right) */}
        <div className="flex items-center justify-between z-10 w-full">
          <span className="text-[10px] sm:text-xs font-semibold text-[#c8993c] uppercase tracking-wider">
            Surah {surah.number}
          </span>
          <span className="text-sm sm:text-base font-amiri font-bold text-[#c8993c]/80 select-none">
            {arabicNum}
          </span>
        </div>

        {/* Middle Content: Arabic Name, English Name, and Verses */}
        <div className="flex flex-col items-center text-center my-1.5 sm:my-2.5 z-10">
          <h3 className="text-xl sm:text-2xl font-amiri font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
            {surah.name}
          </h3>
          <p className="text-[9.5px] sm:text-[11px] font-bold tracking-wider text-zinc-400 dark:text-zinc-500 uppercase mt-0.5">
            {surah.englishName}
          </p>
          <span className="text-[9px] sm:text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 mt-0.5">
            {surah.totalAyat} Verses
          </span>
        </div>

        {/* Bottom Row: Centered RECITE Button or Notify Me */}
        <div className="relative flex items-center justify-center mt-1 z-10 min-h-[32px]">
          {surah.isImplemented ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/recite/${surah.id}`);
              }}
              className="text-[9.5px] sm:text-[10.5px] px-4 sm:px-5 py-1 sm:py-1.5 rounded-full tracking-wider uppercase bg-[#c8993c]/10 border border-[#c8993c]/40 text-[#c8993c] font-bold hover:bg-[#c8993c] hover:text-white flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <span>Recite</span>
            </button>
          ) : (
            <div className="flex items-center justify-between w-full">
              {hasNotified ? (
                <span className="text-[9px] sm:text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  ✓ Notified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNotifyMe(surah.id);
                  }}
                  className="px-2.5 py-0.5 sm:py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider bg-[#c8993c]/10 text-[#c8993c] hover:bg-[#c8993c] hover:text-white transition-all cursor-pointer active:scale-95"
                >
                  Notify me
                </button>
              )}
              <span className="text-[8.5px] text-zinc-400 font-bold uppercase tracking-wider">
                Coming Soon
              </span>
            </div>
          )}
        </div>

        {/* Bottom-right Bookmark Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleToggleBookmark(surah.id);
          }}
          className={`absolute bottom-2 right-2 p-1.5 rounded-full transition-colors z-30 cursor-pointer ${
            isBookmarked
              ? "text-[#c8993c] bg-[#c8993c]/15"
              : "text-zinc-300 dark:text-zinc-600 hover:text-[#c8993c] hover:bg-[#c8993c]/10"
          }`}
          aria-label={isBookmarked ? "Remove Bookmark" : "Bookmark Surah"}
          title={isBookmarked ? "Bookmarked" : "Bookmark"}
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill={isBookmarked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={isBookmarked ? "0" : "2"}
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen flex flex-col pb-16 relative"
    >
      <Header showSettingsBtn onOpenSettings={() => setSettingsOpen(true)} />
      <SettingsDrawer isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 mt-8 flex flex-col gap-8 relative z-10">
        
        {/* Top Mini Support Action: Keep Tilawah Free */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#174e3d]/10 via-[#c8993c]/15 to-[#174e3d]/10 border border-[#c8993c]/30 rounded-2xl px-4 py-2.5 sm:px-5 sm:py-3 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-base sm:text-lg">🤍</span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-bold text-[#1e5e4a] dark:text-[#f7e3a3]">
                Help Keep Tilawah 100% Free &amp; Ad-Free
              </span>
              <span className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400">
                Support the independent developer and cover AI server &amp; hosting costs.
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSupportModalOpen(true)}
            className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#1e5e4a] to-[#256c56] hover:from-[#174e3d] hover:to-[#1e5e4a] text-white font-bold text-[10.5px] sm:text-xs uppercase tracking-wider transition-all shadow-xs flex-shrink-0 cursor-pointer active:scale-95"
          >
            Support ➔
          </button>
        </div>

        {/* Progress Stats Section */}
        {hasSessions ? (
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card p-5 text-center bg-white/60 dark:bg-zinc-800/10">
              <span className="text-zinc-400 font-bold uppercase block mb-1" style={{ fontSize: "10px", letterSpacing: "3px" }}>
                Avg Accuracy
              </span>
              <span className="text-3xl font-bold text-emerald dark:text-emerald-light">
                {stats.avgAccuracy}%
              </span>
            </div>

            <div className="card p-5 text-center bg-white/60 dark:bg-zinc-800/10">
              <span className="text-zinc-400 font-bold uppercase block mb-1" style={{ fontSize: "10px", letterSpacing: "3px" }}>
                Tajweed Quality
              </span>
              <span className="text-3xl font-bold text-emerald dark:text-emerald-light">
                {stats.avgTajweed}%
              </span>
            </div>

            <div className="card p-5 text-center bg-white/60 dark:bg-zinc-800/10">
              <span className="text-zinc-400 font-bold uppercase block mb-1" style={{ fontSize: "10px", letterSpacing: "3px" }}>
                Recitation Fluency
              </span>
              <span className="text-3xl font-bold text-emerald dark:text-emerald-light">
                {stats.avgFluency}%
              </span>
            </div>

            <div className="card p-5 text-center bg-white/60 dark:bg-zinc-800/10">
              <span className="text-zinc-400 font-bold uppercase block mb-1" style={{ fontSize: "10px", letterSpacing: "3px" }}>
                Words Checked
              </span>
              <span className="text-3xl font-bold text-gold">
                {stats.totalAyatRecited}
              </span>
            </div>
          </section>
        ) : (
          <section className="card p-8 text-center bg-gradient-to-br from-white to-[#faf6ee]/60 border border-[#c8993c]/20 rounded-3xl shadow-xs flex flex-col items-center justify-center gap-4 py-10">
            <span className="text-3xl">🎯</span>
            <h3 className="font-bold text-[#1a1208] text-base">Complete your first recitation to see your stats here</h3>
            <p className="text-xs text-zinc-500 max-w-sm">
              Your progress analytics, pronunciation accuracy, fluency, and words practiced will update automatically.
            </p>
            <button
              onClick={() => {
                document.getElementById("surah-list-heading")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-2.5 bg-[#1e5e4a] hover:bg-emerald text-white rounded-xl text-xs font-bold tracking-wider transition-all shadow-md shadow-emerald/10 uppercase cursor-pointer"
            >
              Start Reciting →
            </button>
          </section>
        )}

        {/* View Progress History Banner */}
        <section className="flex justify-between items-center bg-emerald-pale/25 border border-emerald/20 p-5 rounded-2xl shadow-sm">
          <div>
            <h3 className="font-bold text-sm text-emerald dark:text-emerald-light">
              📊 Performance Tracker &amp; Session History
            </h3>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              Visualize your learning curve, tajweed errors, and accuracy metrics over time.
            </p>
          </div>
          <Link
            href="/progress"
            className="px-5 py-2.5 bg-emerald text-white rounded-xl text-xs font-bold tracking-wider hover:bg-emerald-light transition-all shadow-md shadow-emerald/10 uppercase"
          >
            Open Analytics
          </Link>
        </section>

        {/* Search bar */}
        <section className="flex flex-col gap-2">
          <label className="text-zinc-400 font-bold uppercase" style={{ fontSize: "10px", letterSpacing: "3px" }}>
            Search Surah Range
          </label>
          <input
            type="text"
            placeholder="Type surah name (e.g. Al-Fatiha, Ya-Sin)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-4 rounded-xl border border-gold/30 bg-white/70 dark:bg-zinc-800/20 text-ink outline-none focus:border-gold transition-colors text-sm shadow-sm"
          />
        </section>

        {/* Surah Selection Lists */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3" id="surah-list-heading">
            <h2 className="font-amiri text-2xl font-bold text-emerald dark:text-emerald-light uppercase" style={{ letterSpacing: "1px" }}>
              Surah List · فهرس السور
            </h2>
            {/* Progress indicator */}
            <div className="flex items-center gap-3 bg-[#faf6ee] border border-gold/20 px-4 py-1.5 rounded-full text-[11px] font-bold text-zinc-700">
              <span className="flex h-2 w-2 rounded-full bg-emerald"></span>
              <span>{availableNow.length} of 114 Surahs available — we&apos;re adding more every week In Shaa Allah</span>
            </div>
          </div>

          {/* Section 1: Available Now */}
          {availableNow.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-emerald/80 border-b border-emerald/10 pb-1">
                Available Now
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {availableNow.map((surah) => (
                  <div key={surah.id}>
                    {renderSurahCard(surah)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dignified Support Tilawah Banner: Placed right after Available Surahs */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#174e3d] via-[#1e5e4a] to-[#12392b] text-white p-6 sm:p-7 border-2 border-[#c8993c]/40 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 my-2">
            <div className="flex flex-col gap-2 max-w-xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8993c]/20 border border-[#e8c96a]/40 text-[#f7e3a3] text-[10px] font-black uppercase tracking-wider w-fit mx-auto md:mx-0">
                <span>🎁 هدية ودعم للمطور · Gift &amp; Developer Support</span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-amiri font-bold text-[#faf6ee]">
                Support Tilawah &amp; Independent Development
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-medium">
                Tilawah is an independent, community-driven project built to help Muslims practice and learn Quran recitation. Your gifts help cover AI speech verification servers, audio CDN bandwidth, and sustain ongoing development.
              </p>
            </div>

            <div className="flex flex-col items-center gap-2 flex-shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setSupportModalOpen(true)}
                className="w-full sm:w-auto px-7 py-3 rounded-2xl bg-gradient-to-r from-[#c8993c] to-[#e8c96a] hover:from-[#b0842f] hover:to-[#d4b355] text-[#1a1208] font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Support Tilawah</span>
                <span>➔</span>
              </button>
              <span className="text-[10px] text-emerald-200/80 font-medium">
                🇮🇳 UPI, Cards &amp; 🌍 Global USD accepted
              </span>
            </div>
          </section>

          {/* Section 2: Coming This Month */}
          {comingThisMonth.length > 0 && (
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gold/80 border-b border-gold/10 pb-1">
                Coming This Month
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {comingThisMonth.map((surah) => (
                  <div key={surah.id}>
                    {renderSurahCard(surah)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 3: Full Quran Roadmap */}
          {roadmap.length > 0 && (
            <div className="flex flex-col gap-4">
              <button
                onClick={() => setShowRoadmap(!showRoadmap)}
                className="w-full flex items-center justify-between py-3 px-5 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs font-bold text-zinc-600 hover:bg-zinc-100 transition-all cursor-pointer"
              >
                <span>Full Quran Roadmap ({roadmap.length} Surahs)</span>
                <span>{showRoadmap ? "Collapse" : "Show all 114 surahs"}</span>
              </button>

              {showRoadmap && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 animate-[slide-down_0.25s_ease-out]">
                  {roadmap.map((surah) => (
                    <div key={surah.id}>
                      {renderSurahCard(surah)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Voting Community Signal */}
        <section className="bg-white border border-[#c8993c]/15 p-6 rounded-3xl shadow-xs flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-sm text-[#1a1208]">🗳️ Which surah should we add next?</h3>
            <p className="text-[11px] text-zinc-500">Vote by clicking &quot;Notify me&quot; on any coming soon surah above!</p>
          </div>
          <div className="flex flex-col gap-2">
            {topRequested.map((s, idx) => (
              <div key={s.id} className="flex items-center justify-between py-2.5 border-b border-zinc-100 last:border-0 text-xs font-medium">
                <div className="flex items-center gap-3">
                  <span className="text-zinc-400 font-bold w-4">#{idx + 1}</span>
                  <span className="text-[#1a1208]">{s.englishName} <span className="font-amiri font-bold text-zinc-500 ml-1">({s.name})</span></span>
                </div>
                <span className="bg-[#c8993c]/10 text-[#c8993c] px-3 py-1 rounded-full font-bold text-[10px]">
                  {s.voteCount} Votes
                </span>
              </div>
            ))}
          </div>
        </section>

      </main>
      <BottomNav />
      <NewSurahModal
        surahs={newSurahsList}
        isOpen={newSurahsList.length > 0}
        onClose={handleCloseNewSurahModal}
      />
      <SupportModal
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
      />
    </motion.div>
  );
}

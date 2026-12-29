"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import BottomNav from "@/components/Layout/BottomNav";
import { ALL_SURAHS } from "@/lib/quran/surahs";

interface HalaqahChallenge {
  id: string;
  groupName: string;
  surahId: string;
  surahName: string;
  weeklyGoal: number;
  weeks?: number;
  creator: string;
  completedCount: number;
}

const IMPLEMENTED_SURAHS = ALL_SURAHS.filter((s) => s.isImplemented);

export default function HalaqahPage() {
  const [groupName, setGroupName] = useState("");
  const [creator, setCreator] = useState("");
  const [surahId, setSurahId] = useState("1");
  const [weeklyGoal, setWeeklyGoal] = useState(5);
  const [weeks, setWeeks] = useState(4);
  const [challenges, setChallenges] = useState<HalaqahChallenge[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("tilawah_halaqah_challenges");
    let list: HalaqahChallenge[] = [];
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch {
        list = [];
      }
    }

    // Support joining via invite link query params
    const params = new URLSearchParams(window.location.search);
    const inviteGroup = params.get("group");
    const inviteSurah = params.get("surah");
    const inviteGoal = Number(params.get("goal") || "5");
    const inviteCreator = params.get("by") || "Friend";

    if (inviteGroup && inviteSurah) {
      const surahObj = IMPLEMENTED_SURAHS.find((s) => s.id === inviteSurah);
      if (
        surahObj &&
        !list.some(
          (c) => c.groupName === inviteGroup && c.surahId === inviteSurah,
        )
      ) {
        const joined: HalaqahChallenge = {
          id: `${Date.now()}`,
          groupName: inviteGroup,
          surahId: inviteSurah,
          surahName: surahObj.englishName,
          weeklyGoal: inviteGoal,
          creator: inviteCreator,
          completedCount: 0,
        };
        list = [joined, ...list];
        localStorage.setItem(
          "tilawah_halaqah_challenges",
          JSON.stringify(list),
        );
      }
    }

    setChallenges(list);
  }, []);

  const saveChallenges = (next: HalaqahChallenge[]) => {
    setChallenges(next);
    localStorage.setItem("tilawah_halaqah_challenges", JSON.stringify(next));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) return;
    const surahObj =
      IMPLEMENTED_SURAHS.find((s) => s.id === surahId) || IMPLEMENTED_SURAHS[0];
    const newChallenge: HalaqahChallenge = {
      id: `${Date.now()}`,
      groupName: groupName.trim(),
      surahId: surahObj.id,
      surahName: surahObj.englishName,
      weeklyGoal,
      weeks,
      creator: creator.trim() || "Organizer",
      completedCount: 0,
    };
    saveChallenges([newChallenge, ...challenges]);
    setGroupName("");
  };

  const getInviteUrl = (c: HalaqahChallenge) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://tilawah.site";
    return `${origin}/halaqah?group=${encodeURIComponent(c.groupName)}&surah=${c.surahId}&goal=${c.weeklyGoal}&by=${encodeURIComponent(c.creator)}`;
  };

  const handleCopyInvite = async (c: HalaqahChallenge) => {
    const text = `Join our "${c.groupName}" weekly Quran challenge on Tilawah! Recite Surah ${c.surahName} (${c.weeklyGoal}x this week): ${getInviteUrl(c)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(c.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleShareInviteImage = async (c: HalaqahChallenge) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 0, 1350);
    grad.addColorStop(0, "#0d221b");
    grad.addColorStop(1, "#1e5e4a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1350);

    ctx.strokeStyle = "#c8993c";
    ctx.lineWidth = 6;
    ctx.strokeRect(50, 50, 980, 1250);

    // Draw actual Tilawah logo image
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        ctx.drawImage(img, 540 - 60, 95, 120, 120);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = "/icons/icon-192.png";
    });

    ctx.fillStyle = "#c8993c";
    ctx.font = "bold 42px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("TILAWAH HALAQAH", 540, 255);

    ctx.fillStyle = "#d1fae5";
    ctx.font = "30px sans-serif";
    ctx.fillText("WEEKLY QURAN CHALLENGE", 540, 310);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px sans-serif";
    ctx.fillText(c.groupName, 540, 520);

    ctx.fillStyle = "#c8993c";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText(`Surah ${c.surahName}`, 540, 640);

    ctx.fillStyle = "#faf6ee";
    ctx.font = "38px sans-serif";
    ctx.fillText(`Goal: ${c.weeklyGoal}x this week • Invited by ${c.creator}`, 540, 740);

    ctx.fillStyle = "#c8993c";
    ctx.font = "bold 34px sans-serif";
    ctx.fillText("Join free at tilawah.site/halaqah", 540, 1180);

    const text = `Join our "${c.groupName}" weekly Quran challenge on Tilawah! Recite Surah ${c.surahName} (${c.weeklyGoal}x this week): ${getInviteUrl(c)}`;

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], `tilawah-halaqah-${c.surahId}.png`, {
        type: "image/png",
      });
      if (
        typeof navigator !== "undefined" &&
        navigator.share &&
        navigator.canShare?.({ files: [file] })
      ) {
        try {
          await navigator.share({
            title: `Tilawah Halaqah — ${c.groupName}`,
            text,
            files: [file],
          });
          return;
        } catch {
          // fall through
        }
      }
      const link = document.createElement("a");
      link.download = `tilawah-halaqah-${c.surahId}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      await handleCopyInvite(c);
    }, "image/png");
  };

  const handleLogRecitation = (id: string) => {
    const next = challenges.map((c) => {
      const totalGoal = c.weeklyGoal * (c.weeks || 1);
      return c.id === id
        ? { ...c, completedCount: Math.min(totalGoal, c.completedCount + 1) }
        : c;
    });
    saveChallenges(next);
  };

  const handleDeleteChallenge = (id: string) => {
    saveChallenges(challenges.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col pb-24 bg-[#faf6ee] text-[#1a1208]">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 flex flex-col gap-8">
        <section className="flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[3px] text-[#1e5e4a]">
            Community &amp; Study Groups
          </span>
          <h1 className="text-3xl font-black text-[#1a1208]">
            Halaqah Weekly Surah Challenges
          </h1>
          <p className="text-sm text-zinc-600">
            Invite friends, family, or weekend madrasah classes to a shared weekly surah recitation challenge.
          </p>
        </section>

        {/* Create Challenge Form */}
        <form
          onSubmit={handleCreate}
          className="bg-white border border-[#c8993c]/25 rounded-2xl p-6 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-600">
              Halaqah / Group Name
            </label>
            <input
              type="text"
              required
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g. Weekend Madrasah Class"
              className="px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#1e5e4a]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-600">
              Your Name (Optional)
            </label>
            <input
              type="text"
              value={creator}
              onChange={(e) => setCreator(e.target.value)}
              placeholder="e.g. Ustadha Amina"
              className="px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:border-[#1e5e4a]"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-600">
              Surah for This Week
            </label>
            <select
              value={surahId}
              onChange={(e) => setSurahId(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:outline-none focus:border-[#1e5e4a]"
            >
              {IMPLEMENTED_SURAHS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.number}. {s.englishName} ({s.name})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-600">
              Weekly Recitation Goal
            </label>
            <select
              value={weeklyGoal}
              onChange={(e) => setWeeklyGoal(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:outline-none focus:border-[#1e5e4a]"
            >
              <option value={3}>3 times / week</option>
              <option value={5}>5 times / week</option>
              <option value={7}>Daily (7 times / week)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-zinc-600">
              For How Many Weeks
            </label>
            <select
              value={weeks}
              onChange={(e) => setWeeks(Number(e.target.value))}
              className="px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm bg-white focus:outline-none focus:border-[#1e5e4a]"
            >
              <option value={1}>1 week</option>
              <option value={2}>2 weeks</option>
              <option value={4}>4 weeks</option>
              <option value={8}>8 weeks</option>
            </select>
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#1e5e4a] hover:bg-emerald text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
            >
              Create Weekly Challenge
            </button>
          </div>
        </form>

        {/* Active Challenges */}
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[#1a1208]">
            Your Active Challenges
          </h2>
          {challenges.length === 0 ? (
            <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 text-center text-xs text-zinc-500">
              No active Halaqah challenges yet. Create one above and share the invite link!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {challenges.map((c) => {
                const totalGoal = c.weeklyGoal * (c.weeks || 1);
                const pct = Math.min(
                  100,
                  Math.round((c.completedCount / totalGoal) * 100),
                );
                const waText = `Join our "${c.groupName}" weekly Quran challenge on Tilawah! Recite Surah ${c.surahName} (${c.weeklyGoal}x/week${c.weeks ? ` for ${c.weeks} weeks` : ""}): ${getInviteUrl(c)}`;
                return (
                  <div
                    key={c.id}
                    className="bg-white border border-zinc-200/80 rounded-2xl p-5 flex flex-col gap-3 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#c8993c]">
                          By {c.creator}
                        </span>
                        <h3 className="font-bold text-base text-[#1a1208]">
                          {c.groupName}
                        </h3>
                        <p className="text-xs text-zinc-600">
                          Surah {c.surahName} • Goal: {c.weeklyGoal}x/week{c.weeks ? ` for ${c.weeks} week${c.weeks > 1 ? "s" : ""}` : ""}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#1e5e4a] bg-emerald-50 px-2.5 py-1 rounded-full shrink-0">
                        {c.completedCount >= totalGoal
                          ? "Goal Reached"
                          : `${c.completedCount} of ${totalGoal} done`}
                      </span>
                    </div>

                    <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1e5e4a] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <Link
                        href={`/recite/${c.surahId}`}
                        className="px-3 py-1.5 rounded-lg bg-[#1e5e4a] text-white font-bold text-xs"
                      >
                        Recite Now
                      </Link>
                      <button
                        type="button"
                        disabled={c.completedCount >= totalGoal}
                        onClick={() => handleLogRecitation(c.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#faf6ee] border border-[#c8993c]/40 text-[#1a1208] font-bold text-xs cursor-pointer disabled:opacity-60 disabled:cursor-default"
                      >
                        {c.completedCount >= totalGoal
                          ? "✓ Goal Reached"
                          : "+1 Completed"}
                      </button>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(waText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#1e5e4a] text-white font-bold text-xs"
                      >
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => handleShareInviteImage(c)}
                        className="px-3 py-1.5 rounded-lg bg-[#c8993c] text-[#1a1208] font-bold text-xs cursor-pointer"
                      >
                        Share Invite Image
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyInvite(c)}
                        className="px-3 py-1.5 rounded-lg bg-zinc-100 text-zinc-700 font-bold text-xs cursor-pointer"
                      >
                        {copiedId === c.id ? "Copied!" : "Copy Invite"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteChallenge(c.id)}
                        className="px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 font-bold text-xs cursor-pointer ml-auto"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <BottomNav />
    </div>
  );
}

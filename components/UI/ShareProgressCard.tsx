"use client";

import React, { useState } from "react";

interface ShareProgressCardProps {
  surahName: string;
  surahArabic?: string;
  accuracy: number;
  wordsCount: number;
  surahId: string;
}

export default function ShareProgressCard({
  surahName,
  surahArabic,
  accuracy,
  wordsCount,
  surahId,
}: ShareProgressCardProps) {
  const [copied, setCopied] = useState(false);
  const [imageSharedMsg, setImageSharedMsg] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/recite/${surahId}?ref=share`
      : `https://tilawah.site/recite/${surahId}?ref=share`;

  const shareText = `Alhamdulillah! I just recited Surah ${surahName} with ${accuracy}% accuracy (${wordsCount} words) on Tilawah.\n\nPractice your Quran recitation & Tajweed free: ${shareUrl}`;

  const generateProgressCanvas = async (): Promise<HTMLCanvasElement | null> => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const grad = ctx.createLinearGradient(0, 0, 0, 1920);
    grad.addColorStop(0, "#0d221b");
    grad.addColorStop(1, "#1e5e4a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.strokeStyle = "#c8993c";
    ctx.lineWidth = 6;
    ctx.strokeRect(60, 60, 960, 1800);

    // Draw actual Tilawah logo image
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        ctx.drawImage(img, 540 - 64, 110, 128, 128);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = "/icons/icon-192.png";
    });

    ctx.fillStyle = "#c8993c";
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("TILAWAH", 540, 265);

    ctx.fillStyle = "#d1fae5";
    ctx.font = "28px sans-serif";
    ctx.fillText("QURAN RECITATION & TAJWEED", 540, 315);

    if (surahArabic) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 110px serif";
      ctx.fillText(surahArabic, 540, 560);
    }

    ctx.fillStyle = "#faf6ee";
    ctx.font = "bold 56px sans-serif";
    ctx.fillText(`Surah ${surahName}`, 540, 660);

    ctx.beginPath();
    ctx.arc(540, 1020, 210, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = "#c8993c";
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 120px sans-serif";
    ctx.fillText(`${accuracy}%`, 540, 1045);

    ctx.fillStyle = "#a7f3d0";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText("ACCURACY", 540, 1110);

    ctx.fillStyle = "#faf6ee";
    ctx.font = "36px sans-serif";
    ctx.fillText(`${wordsCount} Words Recited`, 540, 1340);

    ctx.fillStyle = "#c8993c";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("Recite free at tilawah.site", 540, 1720);

    return canvas;
  };

  const handleDownloadStoryImage = async () => {
    const canvas = await generateProgressCanvas();
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `tilawah-${surahName.toLowerCase().replace(/\s+/g, "-")}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleShareWithImage = async () => {
    const canvas = await generateProgressCanvas();
    if (!canvas) return;

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File(
        [blob],
        `tilawah-${surahName.toLowerCase().replace(/\s+/g, "-")}.png`,
        { type: "image/png" },
      );

      if (
        typeof navigator !== "undefined" &&
        navigator.share &&
        navigator.canShare?.({ files: [file] })
      ) {
        try {
          await navigator.share({
            title: `Tilawah — Surah ${surahName}`,
            text: shareText,
            files: [file],
          });
          return;
        } catch {
          // User cancelled or unsupported — fall through to download + copy
        }
      }

      handleDownloadStoryImage();
      await handleCopy();
      setImageSharedMsg(true);
      setTimeout(() => setImageSharedMsg(false), 3000);
    }, "image/png");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#0f2920] via-[#163d30] to-[#1e5e4a] text-white rounded-2xl p-5 border border-[#c8993c]/40 flex flex-col gap-3.5 shadow-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#c8993c]">
            Share Milestone
          </span>
          <h4 className="font-bold text-base leading-snug mt-0.5">
            Surah {surahName}
          </h4>
        </div>
        <div className="flex items-center gap-2.5">
          {surahArabic && (
            <span className="font-amiri text-2xl text-[#c8993c] select-none">
              {surahArabic}
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-white/10 border border-[#c8993c]/40 text-xs font-black text-emerald-200">
            {accuracy}%
          </span>
        </div>
      </div>

      <p className="text-xs text-emerald-100/85 leading-relaxed">
        Inspire friends &amp; family - share your progress card with the Tilawah logo.
      </p>

      <button
        type="button"
        onClick={handleShareWithImage}
        className="w-full py-2.5 rounded-xl bg-[#c8993c] hover:bg-[#d6a94e] text-[#1a1208] font-black text-xs uppercase tracking-wider text-center transition-all cursor-pointer shadow-sm"
      >
        {imageSharedMsg
          ? "Image Downloaded & Message Copied!"
          : "Share Progress Image + Message"}
      </button>

      <div className="grid grid-cols-3 gap-2">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#0b1f18] font-bold text-xs text-center transition-all"
        >
          WhatsApp
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs text-center transition-all"
        >
          Share on X
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs text-center transition-all cursor-pointer"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}

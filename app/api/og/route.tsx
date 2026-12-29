import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "Tilawah";
  const subtitle =
    searchParams.get("subtitle") || "Quran Recitation & Tajweed";
  const badge = searchParams.get("badge") || "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background: "linear-gradient(135deg, #0d221b 0%, #1e5e4a 100%)",
          color: "#ffffff",
          border: "8px solid #c8993c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "26px", fontWeight: 800, color: "#c8993c", letterSpacing: "4px" }}>
              TILAWAH
            </span>
            <span style={{ fontSize: "18px", color: "#d1fae5" }}>
              QURAN RECITATION &amp; TAJWEED
            </span>
          </div>
          {badge && (
            <div
              style={{
                padding: "12px 28px",
                borderRadius: "999px",
                background: "rgba(200, 153, 60, 0.2)",
                border: "2px solid #c8993c",
                fontSize: "28px",
                fontWeight: 800,
                color: "#faf6ee",
              }}
            >
              {badge}
            </div>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "58px", fontWeight: 900, lineHeight: 1.15 }}>
            {title}
          </div>
          <div style={{ fontSize: "28px", color: "#d1fae5" }}>
            {subtitle}
          </div>
        </div>

        <div style={{ fontSize: "22px", fontWeight: 700, color: "#c8993c" }}>
          Recite free at tilawah.site
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}

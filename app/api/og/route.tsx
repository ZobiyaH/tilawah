import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams, origin } = new URL(req.url);
  const title = searchParams.get("title") || "Tilawah";
  const subtitle =
    searchParams.get("subtitle") || "Quran Recitation & Tajweed";
  const badge = searchParams.get("badge") || "";
  const logoUrl = `${origin}/icons/icon-192.png`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px",
          background: "linear-gradient(135deg, #0d221b 0%, #1e5e4a 100%)",
          color: "#ffffff",
          border: "8px solid #c8993c",
          fontFamily: "sans-serif",
          textAlign: "center",
        }}
      >
        <img
          src={logoUrl}
          width={150}
          height={150}
          alt="Tilawah Logo"
          style={{
            borderRadius: "28px",
            marginBottom: "20px",
            border: "3px solid #c8993c",
          }}
        />

        <span
          style={{
            fontSize: "24px",
            fontWeight: 800,
            color: "#c8993c",
            letterSpacing: "5px",
            marginBottom: "10px",
          }}
        >
          TILAWAH
        </span>

        <div
          style={{
            fontSize: "52px",
            fontWeight: 900,
            lineHeight: 1.15,
            marginBottom: "12px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontSize: "26px",
            color: "#d1fae5",
            marginBottom: badge ? "18px" : "0px",
          }}
        >
          {subtitle}
        </div>

        {badge && (
          <div
            style={{
              padding: "10px 28px",
              borderRadius: "999px",
              background: "rgba(200, 153, 60, 0.22)",
              border: "2px solid #c8993c",
              fontSize: "24px",
              fontWeight: 800,
              color: "#faf6ee",
            }}
          >
            {badge}
          </div>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}

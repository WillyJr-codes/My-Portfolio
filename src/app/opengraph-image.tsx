import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.name} — ${siteConfig.title}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#08090b",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(124,108,255,0.35), transparent 45%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 24,
            color: "#7c6cff",
            fontWeight: 600,
          }}
        >
          {siteConfig.initials}.dev
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, marginTop: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#9a9ba3", marginTop: 16 }}>
          {siteConfig.title}
        </div>
      </div>
    ),
    { ...size },
  );
}

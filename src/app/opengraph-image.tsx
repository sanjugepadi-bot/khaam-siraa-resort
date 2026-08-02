import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #11291d 0%, #1f4d3a 60%, #2b5c45 100%)",
          color: "white",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#d9b46e",
            marginBottom: 24,
          }}
        >
          Riverside Nature & Adventure
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600 }}>{siteConfig.name}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 20, color: "rgba(255,255,255,0.75)" }}>
          {siteConfig.tagline} — {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}

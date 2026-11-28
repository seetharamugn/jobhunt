import { ImageResponse } from "next/og";
import { brand, hero } from "@/content/landing";

export const alt = `${brand.name}: job search ends, new role begins`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background:
          "radial-gradient(80% 90% at 50% 0%, #16a34a 0%, #0e0f10 70%)",
        color: "white",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 14,
            background: "#16a34a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid rgba(255,255,255,0.4)",
          }}
        >
          {brand.name[0]}
        </div>
        {brand.name}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 88,
          fontWeight: 700,
          letterSpacing: -4,
          lineHeight: 1.05,
        }}
      >
        {hero.headline.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>,
    size,
  );
}

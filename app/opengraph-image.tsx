import { ImageResponse } from "next/og";

export const alt = "Kira Band — every word in the room, every beat of your heart.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(60% 55% at 50% 100%, rgba(60,224,111,.22), #000 70%)",
          backgroundColor: "#000",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, letterSpacing: 4, color: "#3ce06f", textTransform: "uppercase" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#3ce06f" }} />
          Introducing
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1, marginTop: 24 }}>Kira Band</div>
        <div style={{ fontSize: 38, color: "#a7a7ad", marginTop: 28 }}>Every word in the room. Every beat of your heart.</div>
        <div style={{ display: "flex", gap: 40, marginTop: 48, fontSize: 24, color: "#f5f5f7" }}>
          <span>22 g</span>
          <span style={{ color: "#6f6f76" }}>·</span>
          <span>10 h offline audio</span>
          <span style={{ color: "#6f6f76" }}>·</span>
          <span>AI minutes free forever</span>
        </div>
      </div>
    ),
    size
  );
}

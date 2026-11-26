import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          borderRadius: 14,
          color: "#f5f5f7",
          fontSize: 40,
          fontWeight: 800,
          position: "relative",
        }}
      >
        K
        <div style={{ position: "absolute", right: 10, top: 10, width: 10, height: 10, borderRadius: 10, background: "#3ce06f" }} />
      </div>
    ),
    size
  );
}

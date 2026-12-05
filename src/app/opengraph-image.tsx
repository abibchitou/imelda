import { ImageResponse } from "next/og";

export const alt = "Imelda BATAMOUSSI — Scénariste · Autrice";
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#F3F0EB",
          color: "#111111",
        }}
      >
        <div style={{ width: 1040, height: 1, background: "#111111", opacity: 0.3, marginBottom: 40, display: "flex" }} />
        <div style={{ fontSize: 84, letterSpacing: 8, display: "flex" }}>IMELDA BATAMOUSSI</div>
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#6B665F", marginTop: 20, display: "flex" }}>
          SCÉNARISTE · AUTRICE
        </div>
      </div>
    ),
    size
  );
}

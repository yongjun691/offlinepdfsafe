import { ImageResponse } from "next/og";

// src/app/icon.svg redrawn at 16x, as the PNG that directories and launch sites ask for.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#173f76", borderRadius: 112 }}>
        <div style={{ position: "absolute", left: 108, top: 124, width: 296, height: 40, borderRadius: 20, background: "#ffffff" }} />
        <div style={{ position: "absolute", left: 112, top: 208, width: 288, height: 96, borderRadius: 16, background: "#34d399" }} />
        <div style={{ position: "absolute", left: 108, top: 348, width: 200, height: 40, borderRadius: 20, background: "#ffffff" }} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}

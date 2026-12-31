import { ImageResponse } from "next/og";
import { ogImage, site } from "@/config/site";

// Exported as a real PNG file: X, Reddit and most link previews ignore SVG.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "#0f172a",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 180, marginBottom: 48 }}>
          <div style={{ height: 14, width: 180, background: "#475569", borderRadius: 4 }} />
          <div style={{ height: 34, width: 140, background: "#34d399", borderRadius: 4, margin: "14px 0" }} />
          <div style={{ height: 14, width: 110, background: "#475569", borderRadius: 4 }} />
        </div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 40, color: "#34d399" }}>{site.domain}</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 40, color: "#cbd5e1" }}>{ogImage.alt}</div>
      </div>
    ),
    { width: ogImage.width, height: ogImage.height },
  );
}

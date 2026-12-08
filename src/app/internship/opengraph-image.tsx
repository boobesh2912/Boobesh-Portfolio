import { ImageResponse } from "next/og";
import { BATCH } from "@/content/internship";

export const alt = "Live internship batch on 18 December 2026 by Boobesh AG: get noticed and shortlisted";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* The card WhatsApp, LinkedIn and X show when the /internship link is shared. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #14110d 0%, #2b1a14 60%, #9c422b 140%)",
          color: "#f5f1e8",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 5, color: "#ffd9a8" }}>
          ONE LIVE BATCH · 18 DECEMBER 2026 · NO REPEAT
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>
            Sent application after application. Heard nothing back?
          </div>
          <div style={{ marginTop: 22, fontSize: 36, color: "#e9dfcb" }}>
            Learn what gets an intern noticed.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#ffd9a8" }}>
          <div style={{ display: "flex" }}>{BATCH.seats} seats · Online · {BATCH.time}</div>
          <div style={{ display: "flex" }}>Rs {BATCH.price}</div>
        </div>
      </div>
    ),
    size
  );
}

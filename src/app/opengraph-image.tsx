import { ImageResponse } from "next/og";
import { hero } from "@/data/content";

export const alt = `${hero.name}, Frontend Engineer: React, TypeScript, Next.js, Payments`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: "-0.03em" }}>{hero.name}</div>
        <div style={{ marginTop: 32, fontSize: 34, color: "#a1a1aa" }}>
          Frontend Engineer · React, TypeScript, Next.js · Payments
        </div>
      </div>
    ),
    size,
  );
}

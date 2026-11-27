import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.38), transparent 48%), radial-gradient(circle at 20% 80%, rgba(34, 211, 238, 0.25), transparent 48%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7c3aed, #22d3ee)",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            KS
          </div>
          <span style={{ fontSize: "22px", color: "#a1a1aa" }}>
            {siteConfig.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#22d3ee",
            }}
          >
            Full Stack Developer &bull; MERN &bull; Next.js &bull; AWS &amp; DevOps
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#d4d4d8",
          }}
        >
          <span>2+ Years Production Experience &bull; 10+ Projects</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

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
          backgroundColor: "#0C1020",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          border: "2px solid #232B42",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "#DF0E0E",
                color: "#FFFFFF",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              K
            </div>
            <span style={{ fontSize: "22px", color: "#94A3B8" }}>
              {siteConfig.location}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#FFFFFF",
            }}
          >
            {siteConfig.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#DF0E0E",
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
            borderTop: "1px solid #232B42",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94A3B8",
          }}
        >
          <span>2+ Years Experience &bull; 6+ Live Platforms</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

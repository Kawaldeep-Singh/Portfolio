import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — Full Stack Developer & Team Lead`;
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
          padding: "56px 64px",
          backgroundColor: "#0C1020",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Background decorative bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "5px",
            backgroundColor: "#DF0E0E",
          }}
        />

        {/* Subtle dot grid effect */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, #232B42 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.4,
          }}
        />

        {/* Crimson glow blob */}
        <div
          style={{
            position: "absolute",
            right: "60px",
            top: "80px",
            width: "340px",
            height: "340px",
            borderRadius: "50%",
            backgroundColor: "#DF0E0E",
            opacity: 0.07,
            filter: "blur(80px)",
          }}
        />

        {/* Top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#DF0E0E",
                color: "#FFFFFF",
                fontSize: "30px",
                fontWeight: 900,
                letterSpacing: "-1px",
              }}
            >
              K
            </div>
            <span style={{ fontSize: "18px", color: "#64748B", fontWeight: 500 }}>
              {siteConfig.siteUrl.replace("https://", "")}
            </span>
          </div>

          {/* Available badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#0F2010",
              border: "1px solid #10B98140",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#10B981",
              }}
            />
            <span style={{ color: "#10B981", fontSize: "14px", fontWeight: 600 }}>
              Available for Work
            </span>
          </div>
        </div>

        {/* Center content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#DF0E0E",
              textTransform: "uppercase",
              letterSpacing: "3px",
            }}
          >
            Full Stack Developer · Team Lead
          </div>

          <div
            style={{
              fontSize: "72px",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-2px",
              color: "#F6F8FB",
            }}
          >
            Kawaldeep
            <br />
            <span style={{ color: "#DF0E0E" }}>Singh</span>
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#94A3B8",
              lineHeight: 1.5,
              maxWidth: "620px",
            }}
          >
            Building production-grade MERN &amp; Next.js platforms, React Native
            apps, and scalable AWS + Docker infrastructure.
          </div>
        </div>

        {/* Bottom stats row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1E293B",
            paddingTop: "24px",
            position: "relative",
          }}
        >
          {/* Tech chips */}
          <div style={{ display: "flex", gap: "10px" }}>
            {["Next.js", "MERN", "AWS", "Docker", "React Native"].map((tech) => (
              <div
                key={tech}
                style={{
                  backgroundColor: "#1E293B",
                  border: "1px solid #334155",
                  borderRadius: "6px",
                  padding: "6px 14px",
                  color: "#CBD5E1",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "32px" }}>
            {[
              { val: "2+", label: "Years Exp" },
              { val: "10+", label: "Live Sites" },
              { val: "AWS", label: "Cloud Ops" },
            ].map((s) => (
              <div
                key={s.label}
                style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
              >
                <span style={{ fontSize: "26px", fontWeight: 800, color: "#DF0E0E" }}>
                  {s.val}
                </span>
                <span style={{ fontSize: "13px", color: "#64748B", fontWeight: 500 }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom crimson accent bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "3px",
            backgroundColor: "#DF0E0E",
            opacity: 0.5,
          }}
        />
      </div>
    ),
    { ...size }
  );
}

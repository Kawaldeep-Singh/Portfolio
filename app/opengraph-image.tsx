import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteConfig.name}, ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const K = ["#..#", "#.#.", "##..", "#.#.", "#..#"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          backgroundColor: "#0A2F27",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 108, lineHeight: 1, letterSpacing: -4 }}>
            <span>Kawaldeep</span>
            <span>Singh</span>
          </div>
          <div style={{ display: "flex", marginTop: 40, fontSize: 34, color: "#A9C4BB" }}>{siteConfig.role}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {K.map((row, y) => (
            <div key={y} style={{ display: "flex", gap: 8 }}>
              {row.split("").map((cell, x) => (
                <div
                  key={x}
                  style={{ width: 66, height: 66, borderRadius: 4, backgroundColor: cell === "#" ? "#F5B335" : "#14433A" }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}

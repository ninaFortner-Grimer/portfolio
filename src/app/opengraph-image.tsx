import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "R4T3DJ — THE RATYVERSE";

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
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 28%, rgba(52,125,246,0.34), rgba(91,63,214,0.22) 38%, rgba(5,9,20,1) 72%), linear-gradient(180deg, #03060e 0%, #060c1c 100%)",
          color: "#eef3fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              border: "1px solid rgba(166,203,255,0.4)",
              background: "rgba(52,125,246,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "#a6cbff",
            }}
          >
            ◎
          </div>
          <span
            style={{
              fontSize: 20,
              letterSpacing: 6,
              color: "#a6cbff",
              textTransform: "uppercase",
            }}
          >
            THE RATYVERSE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 860 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>
            R4T3DJ
          </div>
          <div style={{ fontSize: 30, color: "#9fb0cb", lineHeight: 1.4 }}>
            Computer science, cybersecurity, technical writeups, research, and deep-space creative exploration.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(166,203,255,0.2)",
            paddingTop: 24,
            fontSize: 18,
            color: "#7284a4",
            letterSpacing: 1,
          }}
        >
          <span>Some answers are hidden in the questions never asked.</span>
          <span style={{ color: "#a6cbff" }}>Writeups · Projects · Research</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

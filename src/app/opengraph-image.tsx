import { ImageResponse } from "next/og";

export const alt = "Gowtham V — Software & AI Engineer & Builder";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#111111",
          color: "#F3F2EE",
          padding: "64px 72px",
          border: "1px solid #2D2D2D",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #292929",
            paddingBottom: "24px",
            fontSize: "18px",
            letterSpacing: "0.2em",
            color: "#8E8D88",
            textTransform: "uppercase",
          }}
        >
          <span>GOWTHAM V // PORTFOLIO</span>
          <span style={{ color: "#84CC16" }}>CONCEPT → DEV → DEPLOY</span>
        </div>

        {/* Main Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "0.22em",
              color: "#8E8D88",
              textTransform: "uppercase",
            }}
          >
            SOFTWARE &amp; AI ENGINEER &amp; BUILDER
          </div>
          <div
            style={{
              fontSize: "86px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#F3F2EE",
              textTransform: "uppercase",
            }}
          >
            Gowtham V
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 300,
              color: "#AAAAAA",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Building web, mobile, AI &amp; hardware systems from concept to deployment.
          </div>
        </div>

        {/* Footer Tags */}
        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "16px",
            letterSpacing: "0.12em",
            color: "#CCCCCC",
            textTransform: "uppercase",
          }}
        >
          {["Full-Stack", "Systems", "Local AI", "Hardware"].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "8px 16px",
                backgroundColor: "#1A1A1A",
                border: "1px solid #2D2D2D",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

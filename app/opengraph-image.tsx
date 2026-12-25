import { ImageResponse } from "next/og";

export const alt =
  "J-Tea — Campus social & academic Android app for verified JIIT students";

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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1c0e 0%, #132a16 55%, #1d4d23 100%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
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
                width: "60px",
                height: "60px",
                borderRadius: "16px",
                background: "#4caf50",
                color: "#051b07",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              JT
            </div>
            <div style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.02em" }}>
              J-Tea
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(76, 175, 80, 0.16)",
              border: "1px solid rgba(76, 175, 80, 0.45)",
              color: "#81c784",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Verified @mail.jiit.ac.in
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Campus social, academics &amp; smart maps for JIIT.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#cbd5cb",
            }}
          >
            Skill Swap, Academic &amp; Badges Leaderboard with privacy controls,
            Ghost Mode Campus Map, Campus Feed, and Campus Events.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a3b5a5",
          }}
        >
          <div>Android 7.0+ (API 24+) • Direct Signed APK</div>
          <div style={{ color: "#66bb6a", fontWeight: 700 }}>com.example.j_tea</div>
        </div>
      </div>
    ),
    { ...size }
  );
}

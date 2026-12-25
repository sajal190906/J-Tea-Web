import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2E7D32",
          borderRadius: "40px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          fontSize: "78px",
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        JT
      </div>
    ),
    { ...size }
  );
}

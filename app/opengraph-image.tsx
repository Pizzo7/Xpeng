import { ImageResponse } from "next/og";

export const alt = "XPENG Ghana — electric cars in Ghana";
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
          justifyContent: "flex-end",
          background: "#0e0e0e",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.16em",
            color: "#c4a35a",
          }}
        >
          XPENG GHANA
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.05,
            marginTop: 18,
            maxWidth: 860,
          }}
        >
          Electric cars in Ghana
        </div>
        <div style={{ fontSize: 28, marginTop: 18, color: "#d8d8d8" }}>
          Quiet power. Long range.
        </div>
      </div>
    ),
    { ...size },
  );
}

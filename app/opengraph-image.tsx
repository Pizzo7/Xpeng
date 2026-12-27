import { ImageResponse } from "next/og";
import { site } from "@/lib/data";
import { shareImage } from "@/lib/seo";
import { theme } from "@/lib/theme";

export const alt = shareImage.alt;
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
          background: theme.background,
          color: theme.text,
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.16em",
            color: theme.accent,
          }}
        >
          {site.siteName.toUpperCase()}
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
          {site.share.title}
        </div>
        <div style={{ fontSize: 28, marginTop: 18, color: theme.textDim }}>
          {site.share.body}
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { loadFont } from "../og-fonts";
import { FOREGROUND, NAME, ROLE, SITE_DOMAIN, TONE } from "../site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

// Share card, written to /card.png by the static export.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 84,
          background: TONE,
          color: FOREGROUND,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
            }}
          >
            {NAME}
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 500,
              marginTop: 22,
              color: "rgba(244,243,241,0.72)",
            }}
          >
            {ROLE}
          </div>
        </div>
        <div
          style={{
            fontFamily: "Geist Mono",
            fontSize: 26,
            color: "rgba(244,243,241,0.5)",
          }}
        >
          {SITE_DOMAIN}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Geist",
          data: await loadFont("geist-sans/Geist-Bold.ttf"),
          weight: 700,
        },
        {
          name: "Geist",
          data: await loadFont("geist-sans/Geist-Medium.ttf"),
          weight: 500,
        },
        {
          name: "Geist Mono",
          data: await loadFont("geist-mono/GeistMono-Regular.ttf"),
          weight: 400,
        },
      ],
    },
  );
}

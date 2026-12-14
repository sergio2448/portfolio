import { ImageResponse } from "next/og";
import { loadFont } from "../og-fonts";
import { FOREGROUND, TONE } from "../site";

export const dynamic = "force-static";
const size = { width: 96, height: 96 };

// Tab icon, written to /icon-sa.png by the static export.
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: TONE,
          color: FOREGROUND,
          borderRadius: "20%",
          fontFamily: "Geist",
          fontWeight: 700,
          fontSize: 45,
          letterSpacing: "-0.04em",
        }}
      >
        SA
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
      ],
    },
  );
}

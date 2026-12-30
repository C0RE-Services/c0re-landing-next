import Wordmark from "@/components/wordmark";
import { ImageResponse } from "next/og";

export const alt = "c0re strength: strength training for iPhone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview image: the wordmark and tagline on the app's background. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 96px",
          background:
            "radial-gradient(circle at 18% 30%, rgba(232,24,69,0.38), rgba(25,25,35,0) 55%), #191923",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Wordmark width={604} />
          <div style={{ marginTop: 22, fontSize: 36, fontWeight: 700, letterSpacing: 14 }}>
            STRENGTH
          </div>
          <div style={{ marginTop: 48, fontSize: 40, color: "#dddde6" }}>
            Stronger starts with a plan.
          </div>
          <div style={{ marginTop: 36, fontSize: 28, color: "#ff5d6c" }}>
            Strength training for iPhone
          </div>
        </div>
      </div>
    ),
    size,
  );
}

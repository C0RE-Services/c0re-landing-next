import { ImageResponse } from "next/og";

export const alt = "c0re strength: strength training for iPhone";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview image: the app icon, name and tagline on the app's background. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background:
            "radial-gradient(circle at 18% 30%, rgba(232,24,69,0.38), rgba(25,25,35,0) 55%), #191923",
          color: "#fff",
        }}
      >
        <svg width="280" height="280" viewBox="0 0 1024 1024">
          <defs>
            <linearGradient id="f" x1="0" y1="0" x2="0.9" y2="1">
              <stop offset="0" stopColor="#ff4e45" />
              <stop offset="1" stopColor="#d00a3d" />
            </linearGradient>
          </defs>
          <rect width="1024" height="1024" rx="230" fill="url(#f)" />
          <g fill="#fff" transform="rotate(-12 512 512)">
            <path
              fillRule="evenodd"
              d="M512 173a339 339 0 1 1 0 678 339 339 0 1 1 0-678Zm0 101a238 238 0 1 0 0 476 238 238 0 1 0 0-476Z"
            />
            <rect x="356" y="477" width="312" height="70" rx="12" />
            <rect x="370" y="394" width="74" height="236" rx="24" />
            <rect x="580" y="394" width="74" height="236" rx="24" />
            <rect x="313" y="441" width="40" height="142" rx="17" />
            <rect x="671" y="441" width="40" height="142" rx="17" />
          </g>
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
            c0re strength
          </div>
          <div style={{ marginTop: 12, fontSize: 40, color: "#9999ac" }}>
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

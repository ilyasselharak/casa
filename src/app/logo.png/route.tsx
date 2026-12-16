import { ImageResponse } from "next/og";

// Raster logo for Organization JSON-LD (Google prefers PNG/JPG to SVG). Same mark as /icon.svg.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#3a1244" }}>
        <svg width="400" height="400" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#4e2159" /><path d="M16 50V30a16 16 0 0 1 32 0v20Z" fill="#ffc53d" /><path d="M32 14v36M16 33h32" stroke="#4e2159" strokeWidth="4" /></svg>
      </div>
    ),
    { width: 512, height: 512 },
  );
}

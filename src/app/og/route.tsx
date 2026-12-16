import { ImageResponse } from "next/og";

// Fallback social sharing image (used when no image is set in Admin → SEO).
// Served as a plain route instead of the `opengraph-image` file convention, because that
// convention overrides every page's own og:image (product and category photos).
const size = { width: 1200, height: 630 };

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#3a1244", color: "#f8fafc" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="96" height="96" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#4e2159" /><path d="M16 50V30a16 16 0 0 1 32 0v20Z" fill="#ffc53d" /><path d="M32 14v36M16 33h32" stroke="#4e2159" strokeWidth="4" /></svg>
          <div style={{ fontSize: 72, fontWeight: 800, letterSpacing: -2 }}>Electro Casa</div>
        </div>
        <div style={{ fontSize: 44, marginTop: 40, maxWidth: 900, lineHeight: 1.2 }}>L’électroménager de toute la maison.</div>
        <div style={{ fontSize: 28, marginTop: 28, color: "#ffc53d" }}>Livraison partout au Maroc, paiement à la livraison</div>
      </div>
    ),
    size,
  );
}

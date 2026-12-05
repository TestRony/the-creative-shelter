import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

export const alt = "The Creative Shelter, a little shelter for big ideas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", background: "#fff5e6", color: "#202020", width: "100%", height: "100%", padding: 66, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 740, paddingTop: 12 }}>
          <span style={{ fontSize: 25, letterSpacing: 5, marginBottom: 25 }}>GRAPHIC DESIGN PORTFOLIO</span>
          <span style={{ fontSize: 104, letterSpacing: -7, fontWeight: 700, lineHeight: 0.97 }}>{site.name}</span>
          <span style={{ fontSize: 34, marginTop: 35, color: "#b54613" }}>{site.tagline}</span>
        </div>
        <div style={{ display: "flex", width: 290, height: 290, background: "#ff7a30", borderRadius: 150, alignItems: "center", justifyContent: "center" }}>
          <svg width="220" height="220" viewBox="0 0 42 42" fill="none">
            <path d="M7 19.5 21 7l14 12.5V32a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" stroke="#202020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 25v-7l5 3a9.2 9.2 0 0 1 6 0l5-3v7c0 4-3 6-8 6s-8-2-8-6z" fill="#202020" />
            <path d="M17 25h.1m7.8 0h.1" stroke="#ff7a30" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
    size,
  );
}

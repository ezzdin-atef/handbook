import { ImageResponse } from "next/og";
import { site } from "@/site.config";

export const dynamic = "force-static";

/** Share preview image. A route named og.png so the static file gets an extension. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#111113",
          color: "#ffffff",
          borderTop: "16px solid #0e7a63",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#a1a1aa" }}>
          {site.logoName}/{site.logoPath}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 34, color: "#a1a1aa", marginTop: 24 }}>{site.description}</div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>{site.fullName}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

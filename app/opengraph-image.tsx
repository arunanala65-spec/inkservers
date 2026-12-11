import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "InkServers — Free Tools. No Hassle.";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          background: "#faf8f3",
          color: "#14161a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 84,
              height: 84,
              borderRadius: 20,
              background: "#14161a",
              color: "#faf8f3",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            IS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 52, fontWeight: 800 }}>InkServers</div>
            <div style={{ fontSize: 30, color: "#1d4ed8", fontWeight: 700 }}>inkservers.xyz</div>
          </div>
        </div>
        <div style={{ marginTop: 56, fontSize: 84, fontWeight: 900, lineHeight: 1.05 }}>
          Free Tools. No Hassle.
        </div>
        <div style={{ marginTop: 28, fontSize: 36, color: "#55534c", lineHeight: 1.35 }}>
          Free online tools that run in your browser. No sign-up, no uploads.
        </div>
        <div style={{ marginTop: 48, height: 8, width: 220, borderRadius: 4, background: "#1d4ed8" }} />
      </div>
    ),
    size
  );
}

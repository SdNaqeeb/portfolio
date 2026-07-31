import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05060A",
          padding: "72px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            left: -120,
            width: 700,
            height: 700,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(94,231,255,0.30) 0%, rgba(5,6,10,0) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            right: -140,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(124,92,255,0.30) 0%, rgba(5,6,10,0) 68%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "#fff",
              color: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div
            style={{
              color: "#8B919C",
              fontSize: 20,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {site.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 700,
              color: "#F4F5F7",
              letterSpacing: -6,
              lineHeight: 1,
              display: "flex",
            }}
          >
            SYED NAQEEB
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 40,
              color: "#5EE7FF",
              letterSpacing: -1,
              display: "flex",
            }}
          >
            Building AI-native web & mobile products
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            color: "#565C66",
            fontSize: 22,
            letterSpacing: 2,
          }}
        >
          <span>REACT</span>
          <span>·</span>
          <span>NEXT.JS</span>
          <span>·</span>
          <span>REACT NATIVE</span>
          <span>·</span>
          <span>TYPESCRIPT</span>
        </div>
      </div>
    ),
    size
  );
}

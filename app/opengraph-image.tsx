import { ImageResponse } from "next/og";

export const alt = "Nawaf Ahmed Mohammed Alnazawi — nawafalnazawi.me";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              width: "56px",
              height: "56px",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(6,182,212,.35)",
              borderRadius: "16px",
              color: "#06B6D4",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            NA
          </div>
          <div style={{ color: "#A1A1AA", fontSize: "22px" }}>PORTFOLIO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "56px", fontWeight: 700, letterSpacing: "-2px" }}>
            Nawaf Ahmed Mohammed Alnazawi
          </div>
          <div style={{ color: "#06B6D4", fontSize: "28px" }}>nawafalnazawi.me</div>
        </div>
        <div
          style={{
            position: "absolute",
            right: "-130px",
            top: "-190px",
            width: "530px",
            height: "530px",
            border: "1px solid rgba(6,182,212,.15)",
            borderRadius: "50%",
          }}
        />
      </div>
    ),
    size,
  );
}

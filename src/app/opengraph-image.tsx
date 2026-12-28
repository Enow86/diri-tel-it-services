import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "DIRI TEL/IT Services";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0B1F3A", color: "#fff" }}>
      <div style={{ fontSize: 110 }}>DIRI TEL/IT Services</div>
      <div style={{ width: 200, height: 10, background: "#F2A900", margin: "30px 0" }} />
      <div style={{ fontSize: 44 }}>Engineering reliable connections.</div>
    </div>,
    size,
  );
}

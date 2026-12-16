import { ImageResponse } from "next/og"

export const alt = "Luiz Eduardo Marques — Automação & DevOps"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0b0909",
          backgroundImage: "radial-gradient(circle at 80% 10%, rgba(232,38,28,0.32), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", color: "#ff4a3d", fontSize: 26, letterSpacing: 8 }}>PORTFÓLIO</div>
        <div style={{ display: "flex", color: "#f3eeec", fontSize: 76, fontWeight: 700, marginTop: 28 }}>
          Luiz Eduardo Marques
          <div style={{ display: "flex", width: 16, height: 16, backgroundColor: "#e8261c", marginLeft: 10, marginTop: 66 }} />
        </div>
        <div style={{ display: "flex", color: "#b3abaa", fontSize: 30, marginTop: 24 }}>
          Automação · DevOps · Infraestrutura &amp; IoT
        </div>
      </div>
    ),
    { ...size },
  )
}

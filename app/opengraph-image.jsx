import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Tarjeta que aparece al compartir el link en WhatsApp, Facebook o LinkedIn.
export const alt = "Emissary: tu WhatsApp responde solo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const png = await readFile(join(process.cwd(), "public/marca/icon.png"));
  const logo = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "radial-gradient(circle at 80% 30%, rgba(124,58,237,0.38), transparent 55%), #07070C", color: "#F5F5F7", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og solo acepta <img> */}
          <img src={logo} width={110} height={110} alt="" />
          <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: -2 }}>Emissary<span style={{ color: "#00D4FF" }}>.</span></span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 58, fontWeight: 800, lineHeight: 1.06 }}>
          <span>Tu WhatsApp responde solo,</span>
          <span style={{ color: "#A78BFA" }}>aunque estés ocupado</span>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "rgba(245,245,247,0.7)" }}>Menús y respuestas · Catálogo por chat · Tus contactos ordenados</div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 24, color: "rgba(245,245,247,0.5)" }}>by Vyntra Orbit · emissary.vyntraorbit.com</div>
      </div>
    ),
    size,
  );
}

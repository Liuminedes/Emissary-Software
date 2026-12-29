import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { META } from "./content";
import { SITE_URL } from "./config";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ weight: "800", subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.title,
  description: META.description,
  keywords: ["bot de WhatsApp", "respuestas automáticas WhatsApp", "chatbot para emprendedores", "WhatsApp para negocios", "catálogo por WhatsApp", "Emissary"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_CO", url: "/", siteName: "Emissary by Vyntra Orbit", title: META.title, description: META.description },
  twitter: { card: "summary_large_image", title: META.title, description: META.description },
  robots: { index: true, follow: true },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Emissary",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows",
  url: SITE_URL,
  description: META.description,
  areaServed: "Latinoamérica",
  publisher: { "@type": "Organization", name: "Vyntra Orbit", url: "https://vyntraorbit.com" },
};

// Aplica el tema guardado antes de pintar, para que no parpadee al recargar en modo oscuro.
const themeScript = `try{if(localStorage.getItem("emissary-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}

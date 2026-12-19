import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const DESCRIPTION =
  "Portfolio de Tomás Ferrer, desarrollador backend: C#, .NET, Java, Node, SQL y APIs REST. Experiencia, estudios y proyectos.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tomás Ferrer — Desarrollador Backend",
  description: DESCRIPTION,
  openGraph: {
    title: "Tomás Ferrer — Desarrollador Backend",
    description: DESCRIPTION,
    type: "website",
    locale: "es_AR",
    images: [{ url: "/workspace.png", alt: "Tomás Ferrer — Portfolio" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

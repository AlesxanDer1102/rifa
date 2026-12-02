import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2da Rifa Pro Navidad 2026 | SINATPSI",
  description: "Elige tus 12 números para la 2da Rifa Pro Navidad 2026 de SINATPSI.",
  robots: { index: false, follow: false },
  icons: { icon: "/logo.jpeg", apple: "/logo.jpeg" },
  openGraph: { images: ["/logo.jpeg"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteNav />
        {children}
      </body>
    </html>
  );
}

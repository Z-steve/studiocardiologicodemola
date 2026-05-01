import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Studio Cardiologico Demola | Fasano",
  description:
    "Studio Cardiologico Demola - Visite cardiologiche, ECG, Ecocardiogramma, Holter e monitoraggio pressione a Fasano, Puglia. Prenota la tua visita.",
  keywords: [
    "cardiologo",
    "fasano",
    "visita cardiologica",
    "ecg",
    "ecocardiogramma",
    "holter",
    "puglia",
  ],
};

export const viewport: Viewport = {
  themeColor: "#0d9488",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

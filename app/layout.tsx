import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Inter est très proche de Google Sans en style et lisibilité
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flo - Workflow guidé pour pitch decks",
  description: "Application guidée pour créer des pitch decks impactants avec l'IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className={`${inter.variable} font-sans h-full overflow-hidden`}>{children}</body>
    </html>
  );
}


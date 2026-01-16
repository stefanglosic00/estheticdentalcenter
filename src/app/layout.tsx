import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PromoBar from "@/components/PromoBar";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Esthetic Dental Center - Clinică Stomatologică Cluj-Napoca",
  description: "Clinica dentară din centrul Clujului, specializată în parodontologie, chirurgie dento-alveolară și estetică dentară.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased font-inter`}
        style={{ paddingTop: 'var(--promo-bar-height, 40px)' }}
      >
        <PromoBar />
        {children}
      </body>
    </html>
  );
}

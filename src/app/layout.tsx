import type { Metadata } from "next";
import { Playfair_Display, Inter, Syne } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Saurabh Kumar - Portfolio",
  description: "Saurabh Kumar - Full-Stack Web App Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${syne.variable} scroll-smooth`}
    >
      <body>{children}</body>
    </html>
  );
}

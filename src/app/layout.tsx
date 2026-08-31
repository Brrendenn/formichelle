import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BackgroundNoise } from "@/components/BackgroundNoise";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "A Special Chapter — Happy Birthday",
  description: "A private digital archive.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${newsreader.variable} font-sans bg-zinc-950 text-zinc-100 antialiased selection:bg-amber-400/30 selection:text-amber-200 min-h-screen overflow-x-hidden`}
      >
        <SmoothScroll>
          <BackgroundNoise />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Bangers, Baloo_2 } from "next/font/google";
import "./globals.css";
import { Atmosphere } from "@/components/atmosphere/Atmosphere";
import { SmoothScroll } from "@/components/SmoothScroll";

/*
  Fonts (next/font/google), a comic-book pairing for "Moss and Iron". Each is
  exposed as the CSS variable that globals.css @theme reads:
    - Bangers  -> --font-display-src  (the classic hand-lettered comic display
                  face; used for headings, labels, and buttons via --font-mono)
    - Baloo 2  -> --font-body-src     (a rounded comic body face used for all
                  running text)
  We want Bangers + Comic Neue, but Comic Neue ships no vietnamese subset and the
  guide is full of diacritics (PHỞ BÒ, HÀ NỘI, bún chả). So body uses Baloo 2,
  the documented Vietnamese-safe comic fallback, which carries the vietnamese
  subset; Bangers also ships vietnamese, so display headings render in-face too.
*/
const display = Bangers({
  subsets: ["latin", "vietnamese"],
  weight: "400",
  variable: "--font-display-src",
  display: "swap",
});

const body = Baloo_2({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body-src",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moss and Iron: A Hà Nội Guide",
  description:
    "A dark, rain-soaked guide to the food and streets of Hà Nội, set in the world of Moss and Iron.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full`}
    >
      <body className="relative min-h-dvh bg-void font-body text-paper antialiased">
        {/* Smooth scroll engine (Lenis + GSAP), disabled under reduced motion. */}
        <SmoothScroll />
        {/* Cinematic frame: rain, grain, vignette, ambient glow. Toggleable. */}
        <Atmosphere />
        <div className="relative z-10 flex min-h-dvh flex-col">{children}</div>
      </body>
    </html>
  );
}

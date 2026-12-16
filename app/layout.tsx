import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";
const instrument = localFont({
  src: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  variable: "--font-instrument",
  style: "italic",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: "Nalar — AI agents for your entire business",
  description:
    "Explore how Nalar connects your company’s data, prepares work across departments and keeps decisions in your hands.",
  robots: { index: false, follow: false },
};
const themeInit = `try { if(localStorage.getItem('nalar-theme')==='dark') document.documentElement.dataset.theme='dark' } catch {}`;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={
        GeistSans.variable +
        " " +
        GeistMono.variable +
        " " +
        instrument.variable
      }
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

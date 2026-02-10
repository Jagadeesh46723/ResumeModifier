import type { Metadata } from "next";
import { Inter, Merriweather, Roboto_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const inter = Inter({
  variable: "--font-geist-sans", // Keeping variable name for compatibility or updating
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-serif",
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResuMate AI - Resume Optimizer",
  description: "AI-powered resume builder designed for professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* html2pdf.js via CDN for compatibility, though npm package is preferred if refactored */}
        {/* <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script> */}
      </head>
      <body
        className={`${inter.variable} ${merriweather.variable} ${robotoMono.variable} antialiased mesh-bg bg-slate-50 text-slate-900 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}

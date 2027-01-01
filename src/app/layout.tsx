import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { LiquidMetalBackground } from "@/components/LiquidMetalBackground";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Portfolio of Mohammad Rihan MR — an AI/ML engineering student building intelligent products, modern web experiences and experimental digital projects.",
  keywords: [
    "Mohammad Rihan MR",
    "Rihan MR",
    "AI/ML Engineer",
    "Machine Learning",
    "Creative Technologist",
    "Web Developer",
    "Next.js",
    "PyTorch",
    "Computer Vision",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Rihan MR" }],
  creator: "Mohammad Rihan MR",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rihanmr.dev",
    title: "Portfolio",
    description:
      "Portfolio of Mohammad Rihan MR — an AI/ML engineering student building intelligent products, modern web experiences and experimental digital projects.",
    siteName: "MOHAMMAD RIHAN MR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio",
    description:
      "Portfolio of Mohammad Rihan MR — an AI/ML engineering student building intelligent products, modern web experiences and experimental digital projects.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f2140c] text-[#f7f3ee] relative selection:bg-[#1c1c1c] selection:text-[#f7f3ee]">
        <CustomCursor />
        <SmoothScroll />
        <LiquidMetalBackground />
        <Navbar />
        <div id="main-content" className="flex-1 w-full flex flex-col relative z-10">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "well.dev — Technical content that brings attraction",
  description:
    "We craft technical content for SaaS, developer tools, and AI companies. Analyze your site for free.",
  keywords: [
    "technical content",
    "developer tools",
    "SaaS content marketing",
    "AI companies",
    "content strategy",
  ],
  openGraph: {
    title: "well.dev — Technical content that brings attraction",
    description:
      "We craft technical content for SaaS, developer tools, and AI companies.",
    siteName: "well.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${geistMono.variable} h-full`}
    >
      <body className="paper min-h-full flex flex-col">{children}</body>
    </html>
  );
}

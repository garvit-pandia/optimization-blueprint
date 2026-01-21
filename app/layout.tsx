import type { Metadata } from "next";
import { Inter, Share_Tech_Mono } from "next/font/google";
import "./globals.css";
import { Background3D } from "@/components/Background3D";
import { Navbar } from "@/components/Navbar";
import { ScanlineOverlay } from "@/components/ScanlineOverlay";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  variable: "--font-share-tech-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Optimization Blueprint",
  description: "High-performance biohacking resource.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${shareTechMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ScanlineOverlay />
        <Background3D />
        <Navbar />
        <main className="flex-grow pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

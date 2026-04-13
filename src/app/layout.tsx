import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import NexusProvider from "@/components/NexusProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Nexus | Immersive Scrollytelling Experience",
  description: "A futuristic digital journey through motion and light.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="antialiased selection:bg-purple-500 selection:text-white overflow-x-hidden">
        <div className="grain-overlay" />
        <SmoothScroll>
          <NexusProvider>
            {children}
          </NexusProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "./cookies/CookieBanner";
import LoadScripts from "./cookies/LoadScripts";
import ButtomTop from "@/components/layout/ButtomTop";
import WelcomeBanner from "@/components/layout/WelcomeBanner";

import { Toaster } from "sonner"; // ⬅️ ADD THIS

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Professional AI-Powered IT Solutions | BISWASS IT Services Private Limited",
  description:
    "BISWASS IT Services Private Limited delivers AI-powered IT solutions including web development, cybersecurity, cloud services, automation, and digital transformation to help businesses scale securely and efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <WelcomeBanner />
        <ButtomTop />

        {/* main content */}
        <main className="flex-grow pt-[70px]">
          {children}
          <CookieBanner />
          <LoadScripts />
        </main>

        <Footer />

        {/* Toasts for success/error messages */}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}

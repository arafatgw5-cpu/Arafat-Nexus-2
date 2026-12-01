import type { Metadata } from "next";
import type { ReactNode } from "react";
import MobileBottomNav from "@/components/MobileBottomNav";
import "./globals.css";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/context/ThemeContext";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://arafat-nexus-2.vercel.app"),
  title: "Easin Arafat | Full-Stack Web Developer",
  description:
    "Portfolio of Easin Arafat, a Full-Stack Web Developer from Bangladesh building clean, responsive, and scalable web applications with React, Next.js, TypeScript, Node.js, NestJS, Express.js, MongoDB, and PostgreSQL.",
  keywords:
    "Easin Arafat, Full-Stack Web Developer, React, Next.js, TypeScript, Node.js, NestJS, Express.js, MongoDB, PostgreSQL, Tailwind CSS, Bangladesh",
  authors: [{ name: "Easin Arafat" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://arafat-nexus-2.vercel.app/",
    title: "Easin Arafat | Full-Stack Web Developer",
    description:
      "Explore Easin Arafat's portfolio featuring Full-Stack ERP, E-commerce, Ticket Booking, and Restaurant Management applications.",
    images: [
      {
        url: "https://arafat-nexus-2.vercel.app/hero.png",
        width: 1200,
        height: 630,
        alt: "Easin Arafat Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Easin Arafat | Full-Stack Web Developer",
    description:
      "Full-Stack Web Developer building scalable applications with Next.js, TypeScript, NestJS, Express.js, MongoDB, and PostgreSQL.",
    images: ["https://arafat-nexus-2.vercel.app/hero.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Navbar />
          <StairTransition />
          <PageTransition>{children}</PageTransition>
          <Toaster />
          <MobileBottomNav />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

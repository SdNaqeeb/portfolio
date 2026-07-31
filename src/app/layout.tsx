import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActionButton from "@/components/FloatingActionButton";
import LoadingScreen from "@/components/LoadingScreen";
import {
  GamingCursor,
  ValorantScene,
  SmoothScroll,
  PageTransitions,
} from "@/components/ClientComponents";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Syed Naqeeb | Full-Stack Developer",
  description:
    "Portfolio of Syed Naqeeb - Full-Stack Developer specializing in ReactJS, React Native, and the MERN Stack.",
  keywords: [
    "Full-Stack Developer",
    "React.js",
    "React Native",
    "MERN Stack",
    "Node.js",
    "MongoDB",
  ],
  authors: [{ name: "Syed Naqeeb" }],
  openGraph: {
    title: "Syed Naqeeb | Full-Stack Developer",
    description: "Portfolio of Syed Naqeeb - Full-Stack Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const bodyClass = [
    geistSans.variable,
    geistMono.variable,
    "antialiased",
    "bg-background",
    "text-foreground"
  ].join(" ");

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={bodyClass}>
        <Providers>
          <SmoothScroll>
            {/* Page transition overlay */}
            <PageTransitions />

            {/* Valorant 3D Background Scene - lazy loaded */}
            <ValorantScene />

            {/* Custom Gaming Cursor - lazy loaded */}
            <GamingCursor />

            <LoadingScreen />
            <Header />
            <main className="relative" data-barba="wrapper">
              <div data-barba="container">
                {children}
              </div>
            </main>
            <Footer />
            <FloatingActionButton />
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  );
}

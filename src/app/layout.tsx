import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";

import RNCopilotFloating from "@/components/rn/RNCopilotFloating";
import RNPWARegister from "@/components/rn/RNPWARegister";
import RNPWASplash from "@/components/rn/RNPWASplash";
import RNCROManager from "@/components/rn/RNCROManager";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RegistrationNetwork | Premium Legal-Tech for Startups",
  description: "The digital business operating system. Start, manage, protect, and grow your Indian enterprise with trust, speed, and premium digital management dashboards.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192x192.png",
    apple: "/icons/icon-192x192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-navy-950 text-navy-950 dark:text-navy-50 font-sans selection:bg-emerald-100 selection:text-emerald-950 dark:selection:bg-emerald-900 dark:selection:text-emerald-100">
        <AuthProvider>
          {children}
          <RNCopilotFloating />
          <RNPWARegister />
          <RNPWASplash />
          <RNCROManager />
        </AuthProvider>
      </body>
    </html>
  );
}


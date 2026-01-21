import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vitalyze - AI-Powered Health Companion | Your Health, Intelligently Understood",
  description:
    "Experience personalized healthcare with AI-powered insights, video consultations, and smart health tracking. Download Vitalyze today.",
  keywords:
    "health app, AI health assistant, telemedicine, doctor consultation, health tracking",
  openGraph: {
    title: "Vitalyze - AI-Powered Health Companion",
    description:
      "Your health, intelligently understood. AI insights, video consultations, and more.",
    url: "https://vitalyze.app",
    siteName: "Vitalyze",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vitalyze - AI-Powered Health Companion",
    description:
      "Your health, intelligently understood. AI insights, video consultations, and more.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${dmSans.variable} antialiased bg-background text-text`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

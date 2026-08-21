import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppProviders } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CampaignPilot AI",
    template: "%s | CampaignPilot AI",
  },
  description:
    "Create smarter social media campaigns with AI-powered planning, captions, content ideas, and analytics.",
  metadataBase: new URL("https://campaignpilot-ai.example.com"),
  openGraph: {
    title: "CampaignPilot AI",
    description: "Create smarter social media campaigns with AI.",
    siteName: "CampaignPilot AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CampaignPilot AI",
    description: "Create smarter social media campaigns with AI.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

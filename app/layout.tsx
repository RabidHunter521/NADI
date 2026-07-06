import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://nadiautomation.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nadi Automation: Automations for Malaysian small businesses",
  description:
    "Reminders, review requests, and lead replies that run by themselves. Built and monitored personally by Faris Irfan for salons, clinics, restaurants, and local businesses across Malaysia.",
  openGraph: {
    title: "Nadi Automation: your business, running a little more by itself",
    description:
      "Reminders, review requests, and lead replies that happen automatically. No long contracts, no jargon, just the manual work taken off your plate.",
    url: siteUrl,
    siteName: "Nadi Automation",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nadi Automation: your business, running a little more by itself",
    description:
      "Reminders, review requests, and lead replies that happen automatically for Malaysian small businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-brand-navy">
        {children}
      </body>
    </html>
  );
}

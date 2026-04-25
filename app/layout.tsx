import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  // 1. Base URL (Crucial for Vercel deployments to resolve images/links correctly)
  metadataBase: new URL("https://fastpay-six.vercel.app"),

  // 2. The Title (What shows up as the big blue link on Google)
  title: {
    default: "FastPay | Secure Digital Wallet & P2P Payments",
    template: "%s | FastPay", // Allows specific pages like 'Receipt | FastPay'
  },

  // 3. The Description (The text right under the blue link on Google)
  description:
    "Send money instantly, generate secure QR payment slips, and manage your budget with FastPay virtual partitions. The ultimate digital wallet experience.",

  // 4. Long-Tail Keywords (What users are actually typing into the search bar)
  keywords: [
    "FastPay",
    "digital wallet",
    "QR payment slips",
    "peer-to-peer money transfer",
    "budget partitions",
    "secure payments Pakistan",
    "send money online",
  ],

  // 5. Open Graph (What shows up when someone pastes your link in WhatsApp/Discord)
  openGraph: {
    title: "FastPay | Secure Digital Wallet",
    description:
      "Send money instantly and generate secure QR payment slips with FastPay.",
    url: "https://fastpay-six.vercel.app",
    siteName: "FastPay",
    locale: "en_PK", // Targeting Pakistani locale based on your PKR currency
    type: "website",
  },

  // 6. Twitter/X Card (For when links are shared on social media)
  twitter: {
    card: "summary_large_image",
    title: "FastPay | Secure Digital Wallet",
    description:
      "Send money instantly and generate secure QR payment slips with FastPay.",
  },

  // 7. Search Engine Directives
  robots: {
    index: true, // Tells Google "Yes, please list my site"
    follow: true, // Tells Google to follow the links on your pages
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

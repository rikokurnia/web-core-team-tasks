import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Capsule — Place for your tickets, booking and documents",
  description:
    "Everything related to travelling stored in one place. Manage your flights, bookings, and documents directly in one iOS app.",
  openGraph: {
    title: "Capsule — Place for your tickets, booking and documents",
    description:
      "Everything related to travelling stored in one place. Never forget anything important.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0374DA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-[#F6FAFF] font-sans text-[#0B0D12] selection:bg-[#1A8DF0]/20 selection:text-[#0356A8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[#0B0D12] focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#0374DA]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

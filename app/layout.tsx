import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Polyglot Quest | Language Learning Adventure",
  description:
    "Gamified language learning experience with personalized paths, interactive lessons, and community leaderboards.",
  icons: {
    icon: "/icons/app-icon.svg",
    apple: "/icons/app-icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#008080",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="min-h-screen bg-gradient-to-b from-teal-500/5 via-white to-white text-slate-900">
        {children}
        <div aria-live="assertive" aria-atomic="true" id="sound-root" className="sr-only" />
      </body>
    </html>
  );
}

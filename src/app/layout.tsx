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

export const metadata: Metadata = {
  title: "Jayce Simpson — CEO, Builder, Strategist",
  description:
    "Jayce Simpson is a tech entrepreneur and digital strategist based in Los Angeles. CEO of Veyda, building at the intersection of wellness technology, AI, and consumer products.",
  openGraph: {
    title: "Jayce Simpson — CEO, Builder, Strategist",
    description:
      "Tech entrepreneur and digital strategist based in LA. CEO of Veyda, building at the intersection of wellness technology, AI, and consumer products.",
    url: "https://jaycesimpson.com",
    siteName: "Jayce Simpson",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://jaycesimpson.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="overflow-hidden h-screen">{children}</body>
    </html>
  );
}

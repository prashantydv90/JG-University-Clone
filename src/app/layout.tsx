import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "JG University | Future-Ready Education in Ahmedabad",
  description:
    "UGC-approved, tech-driven university offering MBA, BBA, MCA, BCA, B.Tech, and more. Experiential learning with industry partnerships in Gujarat.",
  keywords: [
    "JG University",
    "Ahmedabad university",
    "MBA",
    "BBA",
    "BCA",
    "MCA",
    "B.Tech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

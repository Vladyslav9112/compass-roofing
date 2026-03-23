import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Compass Roofing | Professional Roofing Services Across Ontario",
  description:
    "Reliable roof installation, replacement, repair, and emergency roofing services across Ontario — Toronto, London, Kitchener-Waterloo and surrounding areas. Residential & commercial. Fully insured. Free estimates.",
  keywords:
    "roofing Ontario, roof installation Toronto, roof repair London Ontario, roofing contractor Kitchener, emergency roof repair, flat roof, metal roofing, insurance roofing Ontario",
  openGraph: {
    title: "Compass Roofing | Professional Roofing Services Across Ontario",
    description:
      "Reliable roof installation, replacement, and repair for residential and commercial properties across Ontario.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`}>
      <body className="bg-[#0B0B0C] text-white antialiased">{children}</body>
    </html>
  );
}

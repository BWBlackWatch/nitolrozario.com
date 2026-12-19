import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const description =
  "Portfolio of Nitol Vincent Rozario (NVR): 3D artist for film, ads and products, based near Berlin. CG sets, product animation, explainers and VFX.";

export const metadata: Metadata = {
  title: "NVR — Nitol Rozario, 3D Artist",
  description,
  keywords: [
    "3D artist",
    "CGI",
    "product animation",
    "VFX",
    "Blender",
    "Unreal Engine",
    "Berlin",
    "portfolio",
  ],
  authors: [{ name: "Nitol Vincent Rozario" }],
  openGraph: {
    title: "NVR — Nitol Rozario, 3D Artist",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

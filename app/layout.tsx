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
  "Portfolio of Nitol Vincent Rozario (NVR): architect, 3D generalist and CGI artist based in Dhaka, Bangladesh.";

export const metadata: Metadata = {
  title: "NVR — Nitol Rozario, Architect & 3D Generalist",
  description,
  keywords: [
    "architecture",
    "3D generalist",
    "CGI",
    "visualization",
    "Blender",
    "Bangladesh",
    "portfolio",
  ],
  authors: [{ name: "Nitol Vincent Rozario" }],
  openGraph: {
    title: "NVR — Nitol Rozario, Architect & 3D Generalist",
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

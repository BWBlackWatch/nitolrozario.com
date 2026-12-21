import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Only used by the NVR intro, so it looks exactly as approved.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["600"],
});

const description =
  "Portfolio of Nitol Vincent Rozario (NVR): 3D artist for film, ads and products, based near Berlin. CG sets, product animation, explainers and VFX.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nitolrozario.com"),
  title: "Nitol Vincent Rozario — 3D Artist",
  description,
  keywords: [
    "3D artist",
    "CGI",
    "product animation",
    "VFX",
    "Blender",
    "Berlin",
    "portfolio",
  ],
  authors: [{ name: "Nitol Vincent Rozario" }],
  openGraph: {
    title: "Nitol Vincent Rozario — 3D Artist",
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
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide the NVR intro before first paint if it already played this visit. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('nvr-intro-seen'))document.documentElement.classList.add('intro-seen')}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

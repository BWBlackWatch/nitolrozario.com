import type { Metadata } from "next";
import HomeView from "@/components/HomeView";

const shareTitle = "Nitol Vincent Rozario — 3D Artist";
const shareDescription =
  "3D artist for film, ads and products, based in Berlin. CG sets, product animation, explainers and VFX.";

export const metadata: Metadata = {
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    type: "website",
    url: "/",
    images: [
      {
        url: "/og-image-3.jpg",
        width: 1200,
        height: 630,
        alt: "Five projects by Nitol Vincent Rozario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: ["/og-image-3.jpg"],
  },
};

export default function HomePage() {
  return <HomeView />;
}

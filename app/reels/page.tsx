import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "Reels — Nitol Vincent Rozario",
  alternates: { canonical: "/reels" },
};

export default function ReelsPage() {
  return <HomeView section="social" />;
}

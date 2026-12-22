import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "About — Nitol Vincent Rozario",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <HomeView section="about" />;
}

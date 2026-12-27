import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "Arts — Nitol Vincent Rozario",
  alternates: { canonical: "/arts" },
};

export default function ArtsPage() {
  return <HomeView section="personal" />;
}

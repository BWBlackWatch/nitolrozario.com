import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "Work — Nitol Vincent Rozario",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <HomeView section="work" />;
}

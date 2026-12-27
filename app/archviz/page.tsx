import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomeView from "@/components/HomeView";
import { getArchvizProjects } from "@/lib/getProjects";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "Architectural Visualizations — Nitol Vincent Rozario",
  alternates: { canonical: "/archviz" },
};

export default function ArchvizPage() {
  if (getArchvizProjects().length === 0) notFound();
  return <HomeView section="archviz" />;
}

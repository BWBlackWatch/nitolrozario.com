import type { Metadata } from "next";
import HomeView from "@/components/HomeView";
import { metadata as home } from "../page";

export const metadata: Metadata = {
  ...home,
  title: "Contact — Nitol Vincent Rozario",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <HomeView section="contact" />;
}

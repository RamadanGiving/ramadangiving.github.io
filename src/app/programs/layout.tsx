import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programs",
  description: "Five ways we show up: the unhoused, families, Camp Giving, health and wellness, and community.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

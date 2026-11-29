import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "2026, together",
  description:
    "Ramadan Giving's year in review: Waterloo at -21°C, A Moment For You, our first annual gala, RG Ottawa and our 3rd Camp Day.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

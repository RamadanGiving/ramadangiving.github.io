import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impact, year by year",
  description:
    "Ramadan Giving from 2021 to today: $517K+ raised, 6,500+ hot meals and lunch bags, 3,300+ food packages, and the moments behind them, year by year.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

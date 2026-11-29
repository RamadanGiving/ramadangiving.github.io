import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zakat calculator",
  description: "Work out your zakat simply, and learn how to direct it with Ramadan Giving.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

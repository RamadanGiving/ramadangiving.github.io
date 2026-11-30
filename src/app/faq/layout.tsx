import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Questions",
  description: "Tax receipts, volunteering, who we serve and how donations are used.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach the Ramadan Giving team: givingramadan@gmail.com, Instagram and our WhatsApp communities.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

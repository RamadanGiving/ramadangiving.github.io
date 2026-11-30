import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "How two friends and a simple belief became a 100% volunteer-run community movement across Ontario and in Cairo.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

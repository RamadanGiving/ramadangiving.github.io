import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events",
  description: "Family Fun Day, Ramadan 2027, the Giving with Purpose gala and our distribution days.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

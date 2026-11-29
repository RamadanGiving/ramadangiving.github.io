import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giving with Purpose Gala 2027",
  description: "Our second annual fundraising gala: Sunday, February 21, 2027, at Verdi in Mississauga.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

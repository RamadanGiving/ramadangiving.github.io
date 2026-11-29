import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate",
  description: "100% volunteer-run, so 100% of your gift goes to the programs. Give on LaunchGood, by e-Transfer or by card.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

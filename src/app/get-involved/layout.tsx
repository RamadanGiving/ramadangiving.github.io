import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get involved",
  description: "Volunteer at a distribution, join the team, donate items or partner with Ramadan Giving.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

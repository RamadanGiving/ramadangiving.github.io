import type { Metadata } from "next";
import { ZEFFY } from "@/content/site";

export const metadata: Metadata = {
  title: "Donate",
  description: ZEFFY.form
    ? "100% volunteer-run, so 100% of your gift goes to the programs. Give online, once or monthly, or by Interac e-Transfer."
    : "100% volunteer-run, so 100% of your gift goes to the programs. Give by Interac e-Transfer, to the program you choose.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

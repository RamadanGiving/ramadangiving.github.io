import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/content/site";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using Ramadan Giving's website and for giving through it.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    body: (
      <p>
        By accessing and using Ramadan Giving, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to
        these terms, please do not use our services.
      </p>
    ),
  },
  {
    id: "donations",
    title: "Donations",
    body: (
      <>
        <p>
          All donations made through our platform are final and non-refundable unless otherwise required by law. We allocate funds according to donor
          preferences when possible.
        </p>
        <p>
          <strong>We don&apos;t issue tax receipts.</strong> Ramadan Giving isn&apos;t a CRA-registered charity, so donations aren&apos;t
          tax-deductible. We operate under Bridging Borders, a government-registered non-profit organization in Canada. More in our{" "}
          <Link href="/faq">questions and answers</Link>.
        </p>
      </>
    ),
  },
  {
    id: "accounts",
    title: "User accounts",
    body: (
      <p>
        You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
        Please notify us immediately of any unauthorized use.
      </p>
    ),
  },
  {
    id: "nur",
    title: "Nur, our assistant",
    body: (
      <p>
        Nur is an automated assistant. She can make mistakes, so for anything that matters, such as dates, amounts or eligibility for support, please
        confirm with the team. How her conversations are handled is in our <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        Ramadan Giving, a project of Bridging Borders NPO, shall not be liable for any indirect, incidental, special, or consequential damages arising
        out of your use of our services.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to terms",
    body: (
      <p>
        We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of our services
        constitutes acceptance of any changes.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        For questions about these terms, write to us at <a href={`mailto:${CONTACT.general}`}>{CONTACT.general}</a>.
      </p>
    ),
  },
];

export default function TermsOfService() {
  return (
    <LegalPage
      eyebrow="Terms"
      title={
        <>
          The terms of <span className="serif-accent text-brand-700">using this site.</span>
        </>
      }
      intro="What you agree to when you use this website or give through it."
      updated="November 2026"
      sections={SECTIONS}
      other={{ href: "/privacy-policy", label: "Privacy policy" }}
    />
  );
}

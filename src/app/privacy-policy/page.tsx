import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/content/site";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Ramadan Giving collects when you use this website, why, and what you can ask us to do about it.",
};

const mail = <a href={`mailto:${CONTACT.general}`}>{CONTACT.general}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "collect",
    title: "Information we collect",
    body: (
      <>
        <p>
          We collect information you provide directly to us, including your name, email address, and payment information when you make a donation or
          create an account. We also keep a record of the gifts made through this website.
        </p>
        <p>When you write to us by email, WhatsApp or Instagram, we see what you send us there.</p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use your information",
    body: (
      <p>
        We use your information to process donations, send you confirmations and updates about our programs, and improve our services.{" "}
        <strong>We never sell your personal information to third parties.</strong>
      </p>
    ),
  },
  {
    id: "nur",
    title: "Nur, our assistant",
    body: (
      <>
        <p>
          Nur answers questions about Ramadan Giving and can show you around this website. She is run by <a href="https://eesi.ai">EESI</a>. What you
          type or say to her is sent to EESI to produce her answers, and conversations with her, including voice calls, may be recorded by EESI. The
          chat tells you when that applies, before you start.
        </p>
        <p>
          Please don&apos;t share sensitive personal details with Nur. If you or your family need support, <Link href="/contact">write to us</Link>{" "}
          instead: a volunteer will answer.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "Payments and other services",
    body: (
      <>
        <p>
          Online donations go through a form run by Zeffy. Your payment details go to Zeffy and its payment processor, never to us. We see your
          name, email and gift in our Zeffy account, so we can thank you and keep our records.
        </p>
        <p>
          Zeffy, Interac e-Transfers, our WhatsApp communities and Instagram are run by those services. What you share there is covered by their own
          privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "browser",
    title: "What stays in your browser",
    body: (
      <p>
        This website keeps a few choices in your browser so that it works the way you left it: for example whether Nur is shown, and your sign-in if
        you have an account. We don&apos;t use advertising or analytics trackers.
      </p>
    ),
  },
  {
    id: "security",
    title: "Data security",
    body: <p>We implement industry-standard security measures to protect your personal information.</p>,
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <p>
        You have the right to access, correct, or delete your personal information at any time. Write to us at {mail} for any privacy-related request.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: <p>If you have questions about this policy, please write to {mail}.</p>,
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title={
        <>
          Your information, <span className="serif-accent text-brand-700">treated with care.</span>
        </>
      }
      intro="What we collect when you use this website, why, and what you can ask us to do about it."
      updated="December 2026"
      sections={SECTIONS}
      other={{ href: "/terms", label: "Terms of service" }}
    />
  );
}

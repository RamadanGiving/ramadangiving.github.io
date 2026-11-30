"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { AuthShell, Field, FormFooter, FormNote, SubmitButton, plainAuthError } from "@/components/site/utility";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [problem, setProblem] = useState("");
  const { signUp } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProblem("");

    if (!email || !password || !confirmPassword) {
      setProblem("Please fill in all three fields.");
      return;
    }

    if (password !== confirmPassword) {
      setProblem("The two passwords don't match.");
      return;
    }

    if (password.length < 6) {
      setProblem("Your password needs at least 6 characters.");
      return;
    }

    setIsLoading(true);
    const { error } = await signUp(email, password);
    setIsLoading(false);

    if (error) {
      setProblem(plainAuthError(error.message));
    } else {
      toast.success("Account created! Please check your email to confirm.");
      router.push("/login");
    }
  };

  return (
    <AuthShell
      eyebrow="Donor account"
      title={
        <>
          Keep your giving <span className="serif-accent text-brand-700">in one place.</span>
        </>
      }
      lede="An account is optional. It's for donors who give by card and want their gifts and monthly giving together."
      points={["Every card gift you've made, in one place", "Change, pause or stop a recurring gift", "Claim a gift you made as a guest"]}
    >
      <h2 className="font-display text-[1.45rem] font-semibold tracking-tight text-ink">Create your account</h2>
      <p className="mt-1.5 text-[0.95rem] text-muted-foreground">We&apos;ll email you a link to confirm it&apos;s you.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {problem && <FormNote>{problem}</FormNote>}
        <Field
          id="email"
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          id="password"
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          placeholder="At least 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Field
          id="confirmPassword"
          label="Confirm password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          placeholder="The same password again"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <SubmitButton busy={isLoading} busyLabel="Creating your account…">
          Create account
        </SubmitButton>
        <p className="text-[12.5px] leading-relaxed text-muted-foreground">
          By creating an account you agree to our{" "}
          <Link href="/terms" className="font-medium text-ink underline-offset-4 hover:underline">
            terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="font-medium text-ink underline-offset-4 hover:underline">
            privacy policy
          </Link>
          .
        </p>
      </form>

      <FormFooter>
        Already have one?{" "}
        <Link href="/login" className="font-medium text-brand-700 underline-offset-4 hover:underline">
          Sign in
        </Link>
      </FormFooter>
    </AuthShell>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { AuthShell, Field, FormFooter, FormNote, SubmitButton, plainAuthError } from "@/components/site/utility";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [problem, setProblem] = useState("");
  const { signIn, user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  // Back to where they were headed; otherwise to their account.
  const from = searchParams.get("from") || "/dashboard";

  // Already signed in: nothing to do here.
  useEffect(() => {
    if (!loading && user) router.replace(from);
  }, [loading, user, from, router]);
  // Sent back here by the sign-in link in an email that didn't work out.
  const bounced = searchParams.get("error");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProblem("");

    if (!email || !password) {
      setProblem("Please enter your email and your password.");
      return;
    }

    setIsLoading(true);
    const { error } = await signIn(email, password);
    setIsLoading(false);

    if (error) {
      setProblem(plainAuthError(error.message));
    } else {
      toast.success("Welcome back!");
      router.push(from);
    }
  };

  return (
    <AuthShell
      eyebrow="Donor account"
      title={
        <>
          Welcome <span className="serif-accent text-brand-700">back.</span>
        </>
      }
      lede="Sign in to see the gifts you've made by card and to look after a monthly gift."
      points={["Every card gift you've made, in one place", "Change, pause or stop a recurring gift", "Keep your name and email up to date"]}
    >
      <h2 className="font-display text-[1.45rem] font-semibold tracking-tight text-ink">Sign in</h2>
      <p className="mt-1.5 text-[0.95rem] text-muted-foreground">With the email you gave when you donated.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {bounced && !problem && (
          <FormNote>
            {bounced === "config_error"
              ? plainAuthError("not configured")
              : "That sign-in link didn't work or has expired. Sign in below, or reset your password for a new one."}
          </FormNote>
        )}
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
        <div>
          <Field
            id="password"
            label="Password"
            icon={Lock}
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p className="mt-2 text-right text-[13px]">
            <Link href="/reset-password" className="font-medium text-brand-700 underline-offset-4 hover:underline">
              Forgot your password?
            </Link>
          </p>
        </div>
        <SubmitButton busy={isLoading} busyLabel="Signing in…">
          Sign in
        </SubmitButton>
      </form>

      <FormFooter>
        New here?{" "}
        <Link href="/signup" className="font-medium text-brand-700 underline-offset-4 hover:underline">
          Create an account
        </Link>
      </FormFooter>
      <p className="mt-5 text-[12.5px] leading-relaxed text-muted-foreground">
        You never need an account to give.{" "}
        <Link href="/donate" className="font-medium text-ink underline-offset-4 hover:underline">
          Donate
        </Link>{" "}
        any time.
      </p>
    </AuthShell>
  );
}

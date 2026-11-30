"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Mail } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { AuthShell, Field, FormFooter, FormNote, SubmitButton, plainAuthError } from "@/components/site/utility";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [problem, setProblem] = useState("");
  const [sent, setSent] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  // The link in the email brings them back here signed in for one thing: choosing a new password.
  const isResetMode = !!token || recovering;

  useEffect(() => {
    if (/type=recovery/.test(window.location.hash)) setRecovering(true);
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((event: string) => {
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setProblem("");

    if (!email) {
      setProblem("Please enter the email you signed up with.");
      return;
    }

    if (!supabase) {
      setProblem(plainAuthError("not configured"));
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        throw error;
      }

      setSent(true);
      toast.success("Password reset email sent! Please check your inbox.");
    } catch (error: any) {
      setProblem(plainAuthError(error.message || "We couldn't send the email. Please try again."));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setProblem("");

    if (!password || !confirmPassword) {
      setProblem("Please fill in both fields.");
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

    if (!supabase) {
      setProblem(plainAuthError("not configured"));
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        throw error;
      }

      toast.success("Password updated successfully!");
      router.push("/login");
    } catch (error: any) {
      setProblem(plainAuthError(error.message || "We couldn't update your password. Please try again."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthShell
      eyebrow="Donor account"
      title={
        isResetMode ? (
          <>
            A fresh <span className="serif-accent text-brand-700">start.</span>
          </>
        ) : (
          <>
            Locked out? <span className="serif-accent text-brand-700">It happens.</span>
          </>
        )
      }
      lede={
        isResetMode
          ? "Choose a new password. You'll sign in with it from now on."
          : "Tell us the email on your account and we'll send a link to choose a new password."
      }
    >
      <h2 className="font-display text-[1.45rem] font-semibold tracking-tight text-ink">{isResetMode ? "Choose a new password" : "Reset your password"}</h2>
      <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
        {isResetMode ? "At least 6 characters." : "The link works once and expires after a while."}
      </p>

      {isResetMode ? (
        <form onSubmit={handleResetPassword} noValidate className="mt-7 space-y-5">
          {problem && <FormNote>{problem}</FormNote>}
          <Field
            id="password"
            label="New password"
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
          <SubmitButton busy={isLoading} busyLabel="Saving…">
            Save new password
          </SubmitButton>
        </form>
      ) : (
        <form onSubmit={handleRequestReset} noValidate className="mt-7 space-y-5">
          {problem && <FormNote>{problem}</FormNote>}
          {sent && !problem && (
            <FormNote tone="ok">
              If <strong className="font-semibold">{email}</strong> has an account, a link is on its way. Check your inbox, and your spam folder too.
            </FormNote>
          )}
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
          <SubmitButton busy={isLoading} busyLabel="Sending…">
            {sent ? "Send it again" : "Send me a link"}
          </SubmitButton>
        </form>
      )}

      <FormFooter>
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-brand-700 underline-offset-4 hover:underline">
          Sign in
        </Link>
      </FormFooter>
    </AuthShell>
  );
}

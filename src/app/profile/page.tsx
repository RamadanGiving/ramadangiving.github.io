"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** The donor's profile now lives in their account, next to their gifts. */
export default function ProfileMoved() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/dashboard/profile");
  }, [router]);
  return (
    <p className="py-24 text-center text-muted-foreground">
      Your profile is now part of{" "}
      <Link href="/dashboard/profile" className="font-medium text-brand-700 underline underline-offset-4">
        your account
      </Link>
      .
    </p>
  );
}

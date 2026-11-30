"use client";

import { AccountNav, PageHead, StatusBadge } from "@/components/site/utility";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DollarSign, Heart, Repeat } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?from=${encodeURIComponent("/dashboard")}`);
    }
  }, [user, loading, router]);

  const { data: donations, isLoading: donationsLoading } = useQuery({
    queryKey: ["userDonations", user?.id],
    queryFn: async () => {
      if (!supabase || !user) return [];
      const { data, error } = await supabase
        .from("donations")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const { data: stats } = useQuery({
    queryKey: ["userStats", user?.id],
    queryFn: async () => {
      if (!supabase || !user) return { total: 0, count: 0, recurring: 0 };
      const { data, error } = await supabase
        .from("donations")
        .select("amount, is_recurring")
        .eq("user_id", user.id)
        .eq("status", "completed");
      if (error) throw error;
      
      const total = data?.reduce((sum: number, d: any) => sum + Number(d.amount || 0), 0) || 0;
      const count = data?.length || 0;
      const recurring = data?.filter((d: any) => d.is_recurring).length || 0;
      
      return { total, count, recurring };
    },
    enabled: !!user,
  });

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-7">
      <PageHead
        eyebrow="Your account"
        title={
          <>
            Welcome back, <span className="serif-accent text-brand-700">{user.email?.split("@")[0]}.</span>
          </>
        }
        lede="The gifts you've made by card, and the ones you give every month."
      />
      <AccountNav />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Given so far</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  ${stats?.total.toFixed(2) || "0.00"}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Gifts</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {stats?.count || 0}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Recurring gifts</p>
                <p className="text-2xl font-bold text-foreground mt-1">
                  {stats?.recurring || 0}
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center">
                <Repeat className="w-6 h-6 text-gold" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold tracking-tight text-ink">Recent gifts</h2>
              <Link href="/dashboard/donations">
                <Button variant="ghost" size="sm">See all</Button>
              </Link>
            </div>
            {donationsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            ) : donations && donations.length > 0 ? (
              <div className="space-y-3">
                {donations.slice(0, 3).map((donation: any) => (
                  <div
                    key={donation.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-secondary/30"
                  >
                    <div>
                      <p className="font-medium text-foreground">
                        ${donation.amount} {donation.is_recurring && <span className="text-xs text-muted-foreground">(Recurring)</span>}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(donation.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <StatusBadge status={donation.status} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Heart className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-muted-foreground">No donations yet</p>
                <Link href="/donate">
                  <Button variant="outline" className="mt-4">
                    Make Your First Donation
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <h2 className="font-display text-lg font-semibold tracking-tight text-ink">Give again</h2>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Once, or every month, to the cause you choose. Gave as a guest before? Add that gift to this account.
            </p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <Button asChild size="lg">
                <Link href="/donate">
                  <Heart className="h-4 w-4" />
                  Make a gift
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/claim-donation">Claim a guest gift</Link>
              </Button>
            </div>
            <p className="mt-5 rounded-2xl bg-[#F7F4EC] px-4 py-3 text-[12.5px] leading-relaxed text-ink/70">
              Ramadan Giving operates under Bridging Borders, a government-registered non-profit, and does not issue tax receipts.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

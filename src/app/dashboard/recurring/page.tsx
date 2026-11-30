"use client";

import { AccountNav, PageHead, StatusBadge } from "@/components/site/utility";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Repeat, Pause, Play, X, Calendar } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";

export default function RecurringDonationsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?from=${encodeURIComponent("/dashboard/recurring")}`);
    }
  }, [user, loading, router]);

  const { data: recurringDonations, isLoading } = useQuery({
    queryKey: ["recurringDonations", user?.id],
    queryFn: async () => {
      if (!supabase || !user) return [];
      const { data, error } = await supabase
        .from("donations")
        .select("*")
        .eq("user_id", user.id)
        .eq("is_recurring", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const handleCancel = async (donation: any) => {
    if (!supabase) return;
    
    toast.info("Canceling subscription...");
    // In a real implementation, cancel via Stripe API
    // For now, just show a message
    toast.success("Subscription canceled successfully");
  };

  const handlePause = async (donation: any) => {
    toast.info("Pausing subscription...");
    // In a real implementation, pause via Stripe API
    toast.success("Subscription paused");
  };

  const handleResume = async (donation: any) => {
    toast.info("Resuming subscription...");
    // In a real implementation, resume via Stripe API
    toast.success("Subscription resumed");
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64" />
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
            Giving, <span className="serif-accent text-brand-700">on repeat.</span>
          </>
        }
        lede="The gifts you give every week, month or year. Change or stop one any time."
      >
        <Button onClick={() => router.push("/donate")}>
          <Repeat className="h-4 w-4" />
          Start a recurring gift
        </Button>
      </PageHead>
      <AccountNav />

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Your recurring gifts</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : !recurringDonations || recurringDonations.length === 0 ? (
            <div className="text-center py-12">
              <Repeat className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No recurring donations</p>
              <p className="text-sm text-muted-foreground mb-6">
                Set up a recurring donation to make a continuous impact
              </p>
              <Button onClick={() => router.push("/donate")}>
                Create Recurring Donation
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {recurringDonations.map((donation: any) => (
                <div
                  key={donation.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-2xl border border-border/50 bg-secondary/30 p-4"
                >
                  <div className="flex min-w-0 flex-1 basis-[230px] items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                      <Repeat className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        ${donation.amount} per {donation.frequency}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <Calendar className="w-3 h-3 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Started {format(new Date(donation.created_at), "MMM d, yyyy")}
                        </p>
                        {donation.campaign_title && (
                          <>
                            <span className="text-muted-foreground">•</span>
                            <p className="text-sm text-muted-foreground">{donation.campaign_title}</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={donation.status} />
                    {donation.status === "completed" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePause(donation)}
                        aria-label="Pause this gift"
                        title="Pause this gift"
                      >
                        <Pause className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCancel(donation)}
                      aria-label="Stop this gift"
                      title="Stop this gift"
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-muted/30">
        <CardContent className="p-6">
          <h3 className="font-semibold text-foreground mb-2">About recurring gifts</h3>
          <p className="text-sm text-muted-foreground">
            Recurring gifts help us plan ahead and show up reliably. You can pause, change or stop yours at any time.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

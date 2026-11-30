"use client";

import { AccountNav, PageHead } from "@/components/site/utility";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CreditCard, Plus, Trash2, Check } from "lucide-react";
import { toast } from "sonner";

export default function PaymentMethodsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push(`/login?from=${encodeURIComponent("/dashboard/payment-methods")}`);
    }
  }, [user, loading, router]);

  // In a real implementation, fetch payment methods from Stripe
  // For now, showing placeholder
  const paymentMethods: any[] = [];

  const handleAddPaymentMethod = () => {
    // Redirect to Stripe payment method setup
    toast.info("Payment method management coming soon. You can add payment methods during checkout.");
  };

  const handleSetDefault = (id: string) => {
    toast.info("Setting default payment method...");
  };

  const handleRemove = (id: string) => {
    toast.info("Removing payment method...");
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
            Your <span className="serif-accent text-brand-700">cards.</span>
          </>
        }
        lede="The cards saved for your gifts. Card details are held by Stripe, not by us."
      >
        <Button onClick={handleAddPaymentMethod}>
          <Plus className="h-4 w-4" />
          Add a card
        </Button>
      </PageHead>
      <AccountNav />

      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Saved cards</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentMethods.length === 0 ? (
            <div className="text-center py-12">
              <CreditCard className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No cards saved yet</p>
              <p className="text-sm text-muted-foreground mb-6">
                Payment methods are saved automatically when you make a donation. You can also add one during checkout.
              </p>
              <Button onClick={() => router.push("/donate")}>
                Make a gift
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-2xl border border-border/50 bg-secondary/30 p-4"
                >
                  <div className="flex min-w-0 flex-1 basis-[230px] items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                      <CreditCard className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {method.brand?.toUpperCase()} •••• {method.last_four}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Expires {method.expiry_month}/{method.expiry_year}
                      </p>
                    </div>
                    {method.is_default && (
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {!method.is_default && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSetDefault(method.id)}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Make default
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(method.id)}
                      aria-label="Remove this card"
                      title="Remove this card"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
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
          <h3 className="font-semibold text-foreground mb-2">Security</h3>
          <p className="text-sm text-muted-foreground">
            Your payment methods are securely stored and encrypted. We never store your full card details.
            All payments are processed securely through Stripe.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

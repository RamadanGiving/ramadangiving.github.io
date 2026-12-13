"use client";

import { DonateHero } from "@/components/donate/DonateHero";
import { GiftCalculator } from "@/components/donate/GiftCalculator";
import { ETransferSection } from "@/components/donate/ETransferSection";
import { ZeffyGiving } from "@/components/donate/ZeffyGiving";
import { InKind } from "@/components/donate/InKind";
import { MoreWays } from "@/components/donate/MoreWays";

export default function Donate() {
  return (
    <>
      <DonateHero />
      {/* One clear path: see what a gift becomes, give it on Zeffy's form, then the other ways. */}
      <GiftCalculator />
      <ZeffyGiving />
      <ETransferSection />
      <InKind />
      <MoreWays />
    </>
  );
}

"use client";

import { DonateHero } from "@/components/donate/DonateHero";
import { CampaignCards } from "@/components/donate/CampaignCards";
import { GiftCalculator } from "@/components/donate/GiftCalculator";
import { ETransferSection } from "@/components/donate/ETransferSection";
import { CardGiving } from "@/components/donate/CardGiving";
import { InKind } from "@/components/donate/InKind";
import { MoreWays } from "@/components/donate/MoreWays";

export default function Donate() {
  return (
    <>
      <DonateHero />
      <CampaignCards />
      <GiftCalculator />
      <ETransferSection />
      <CardGiving />
      <InKind />
      <MoreWays />
    </>
  );
}

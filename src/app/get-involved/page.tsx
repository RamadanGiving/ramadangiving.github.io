"use client";

import { InvolvedHero } from "@/components/get-involved/InvolvedHero";
import { WaysToHelp } from "@/components/get-involved/WaysToHelp";
import { DistributionDay } from "@/components/get-involved/DistributionDay";
import { FundraiseAndBlood } from "@/components/get-involved/FundraiseAndBlood";
import { VolunteerFaq } from "@/components/get-involved/VolunteerFaq";

export default function GetInvolved() {
  return (
    <>
      <InvolvedHero />
      <WaysToHelp />
      <DistributionDay />
      <FundraiseAndBlood />
      <VolunteerFaq />
    </>
  );
}

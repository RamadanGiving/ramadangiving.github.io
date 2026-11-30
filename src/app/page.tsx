"use client";

import { Hero } from "@/components/home/Hero";
import { Story } from "@/components/home/Story";
import { Impact } from "@/components/home/Impact";
import { ProgramsShowcase } from "@/components/home/ProgramsShowcase";
import { MomentsRail } from "@/components/home/MomentsRail";
import { WhereMap } from "@/components/home/WhereMap";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { GiveCalculator } from "@/components/home/GiveCalculator";
import { HomeFaq, JoinCta, Partners, Voices } from "@/components/home/Closing";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Impact />
      <ProgramsShowcase />
      <GiveCalculator />
      <MomentsRail />
      <UpcomingEvents tone="white" />
      <WhereMap />
      <Voices />
      <Partners />
      <JoinCta />
      <HomeFaq />
    </>
  );
}

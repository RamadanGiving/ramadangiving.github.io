"use client";

import { AboutHero } from "@/components/about/AboutHero";
import { StoryTimeline } from "@/components/about/StoryTimeline";
import { MissionVision } from "@/components/about/MissionVision";
import { Values } from "@/components/about/Values";
import { HowWeWork } from "@/components/about/HowWeWork";
import { Leadership } from "@/components/about/Leadership";
import { Transparency } from "@/components/about/Transparency";
import { AboutClosing } from "@/components/about/AboutClosing";

export default function About() {
  return (
    <>
      <AboutHero />
      <StoryTimeline />
      <MissionVision />
      <Values />
      <HowWeWork />
      <Leadership />
      <Transparency />
      <AboutClosing />
    </>
  );
}

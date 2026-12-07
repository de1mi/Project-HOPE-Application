import React from "react";
import { MobileFrameShell } from "../../../components/shell/MobileFrameShell";
import { getScreenByRoute } from "../../../data/screensRegistry";
import {
  ONBOARDING_SLIDES,
  OnboardingSlideView,
} from "../../../components/onboarding/OnboardingSlideView";

export function generateStaticParams() {
  return ONBOARDING_SLIDES.map((s) => ({ slide: s.slug }));
}

export default async function OnboardingSlideSubPage({
  params,
}: {
  params: Promise<{ slide: string }>;
}) {
  const { slide } = await params;
  const current =
    ONBOARDING_SLIDES.find((s) => s.slug === slide) ?? ONBOARDING_SLIDES[0];
  const screen = getScreenByRoute("/onboarding/");

  return (
    <MobileFrameShell screen={screen} hideBottomTabs hideTopBar cleanWhite>
      <OnboardingSlideView slide={current} />
    </MobileFrameShell>
  );
}

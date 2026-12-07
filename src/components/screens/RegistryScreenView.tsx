"use client";

import React from "react";
import { AppScreenRoute, getScreenByRoute } from "../../data/screensRegistry";
import { FinancingHubView } from "./FinancingHubViews";
import { CareHubView } from "./CareHubViews";
import { RepaymentsHubView } from "./RepaymentsHubViews";
import { ProfileHubView } from "./ProfileHubViews";
import { CareConciergeView } from "../concierge/CareConciergeView";

export function RegistryScreenView({ route }: { route: string }) {
  const screen: AppScreenRoute =
    getScreenByRoute(route) ?? getScreenByRoute("/profile/")!;

  if (screen.hub === "financing") {
    return <FinancingHubView screen={screen} />;
  }

  if (screen.hub === "care") {
    return <CareHubView screen={screen} />;
  }

  if (screen.hub === "repayments") {
    return <RepaymentsHubView screen={screen} />;
  }

  if (screen.route === "/profile/concierge/") {
    return (
      <CareConciergeView
        screen={screen}
        backHref="/profile/"
        primaryCtaLabel="Back to Profile"
        primaryCtaHref="/profile/"
      />
    );
  }

  return <ProfileHubView screen={screen} />;
}

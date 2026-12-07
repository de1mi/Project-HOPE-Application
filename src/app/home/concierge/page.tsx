import React from "react";
import { getScreenByRoute } from "../../../data/screensRegistry";
import { CareConciergeView } from "../../../components/concierge/CareConciergeView";

export default function HomeConciergePage() {
  const screen = getScreenByRoute("/home/concierge/");

  return (
    <CareConciergeView
      screen={screen}
      backHref="/home/"
      primaryCtaLabel="Browse Accredited AFRH Clinics"
      primaryCtaHref="/clinics/"
    />
  );
}

import React from "react";
import { AppEnrolStepClient } from "./AppEnrolStepClient";

export function generateStaticParams() {
  return [
    { step: "create-account" },
    { step: "verify-otp" },
    { step: "personal-details" },
    { step: "partner-details" },
    { step: "employment-income" },
    { step: "consent" },
    { step: "review" },
    { step: "enrollee-id-issued" },
  ];
}

export default async function AppEnrolStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  return <AppEnrolStepClient step={step} />;
}

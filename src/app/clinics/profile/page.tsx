import React from "react";
import { ClinicsHubView } from "../../../components/screens/ClinicsHubViews";
import { getScreenByRoute } from "../../../data/screensRegistry";

export default function ClinicProfilePage() {
  return <ClinicsHubView screen={getScreenByRoute("/clinics/profile/")} />;
}

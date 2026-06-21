"use client";

import ViewportStage from "@/components/dashboard/viewport-stage";
import { useDashboard } from "@/components/dashboard/dashboard-context";

export default function Application() {
  const { activeTab } = useDashboard();

  return <ViewportStage activeTab={activeTab} />;
}

"use client";

import Sidebar from "@/components/dashboard/sidebar";
import { DashboardProvider, useDashboard } from "@/components/dashboard/dashboard-context";

function DashboardShell({ children }: { children: React.ReactNode }) {
  const { activeTab, setActiveTab, collapsed, setCollapsed } = useDashboard();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0B0B0C] text-foreground select-none relative">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />
      {children}
    </div>
  );
}

export default function DashboardClient({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <DashboardShell>{children}</DashboardShell>
    </DashboardProvider>
  );
}

"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { SidebarTab } from "./sidebar";

interface DashboardContextValue {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<SidebarTab>("Calls");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <DashboardContext value={{ activeTab, setActiveTab, collapsed, setCollapsed }}>
      {children}
    </DashboardContext>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}

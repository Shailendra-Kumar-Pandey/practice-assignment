"use client";

import { useState, type ReactNode } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import type { SessionUser } from "@/lib/session";

interface DashboardShellProps {
  user: SessionUser;
  onSignOut: () => Promise<void>;
  children: ReactNode;
}

export default function DashboardShell({
  user,
  onSignOut,
  children,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  function handleToggleSidebar() {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileOpen((prev) => !prev);
    } else {
      setDesktopCollapsed((prev) => !prev);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eef2f6] text-slate-900">
      <Navbar
        userName={user.name}
        userRole={user.role}
        onToggleSidebar={handleToggleSidebar}
        onSignOut={onSignOut}
      />

      <div className="flex flex-1">
        <Sidebar
          userName={user.name}
          userRole={user.role}
          isOpen={mobileOpen}
          isCollapsed={desktopCollapsed}
          onClose={() => setMobileOpen(false)}
          onSignOut={onSignOut}
        />

        <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

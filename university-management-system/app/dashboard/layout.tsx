import { Suspense, type ReactNode } from "react";
import DashboardShell from "@/component/DashboardShell";
import { logoutAction } from "@/lib/auth";
import { requireAuthenticatedUser } from "@/lib/session";

function DashboardLayoutFallback() {
  return (
    <div className="flex min-h-screen flex-col bg-[#eef2f6]">
      <div className="h-16 border-b border-slate-200 bg-white px-6" />
      <div className="flex flex-1">
        <div className="hidden w-64 border-r border-slate-200 bg-white lg:block" />
        <div className="flex-1 p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="h-9 w-48 animate-pulse rounded-xl bg-slate-200/80" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-32 animate-pulse rounded-2xl bg-white shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function AuthenticatedDashboard({ children }: { children: ReactNode }) {
  // Checks session cookie and calls redirect("/") if unauthorized.
  const user = await requireAuthenticatedUser();

  return (
    <DashboardShell user={user} onSignOut={logoutAction}>
      {children}
    </DashboardShell>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Suspense fallback={<DashboardLayoutFallback />}>
      <AuthenticatedDashboard>{children}</AuthenticatedDashboard>
    </Suspense>
  );
}

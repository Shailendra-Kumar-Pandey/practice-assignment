"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

export type SidebarIconName =
  | "dashboard"
  | "students"
  | "teachers"
  | "home"
  | "docs";

export interface SidebarNavItem {
  label: string;
  href: string;
  icon: SidebarIconName;
  badge?: string;
  exact?: boolean;
}

export const DEFAULT_SIDEBAR_ITEMS: SidebarNavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
    exact: true,
  },
  {
    label: "Students",
    href: "/dashboard/students",
    icon: "students",
  },
  {
    label: "Teachers",
    href: "/dashboard/teachers",
    icon: "teachers",
    badge: "NEW",
  },
];

export interface SidebarProps {
  items?: SidebarNavItem[];
  userName?: string;
  userRole?: string;
  isOpen?: boolean;
  isCollapsed?: boolean;
  onClose?: () => void;
  onSignOut?: () => void | Promise<void>;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "SP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function renderIcon(icon: SidebarIconName, isActive: boolean): ReactNode {
  const className = `h-4 w-4 shrink-0 ${
    isActive ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"
  }`;

  switch (icon) {
    case "dashboard":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case "students":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" />
        </svg>
      );
    case "teachers":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "home":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" strokeLinejoin="round" />
        </svg>
      );
    case "docs":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" strokeLinejoin="round" />
          <path d="M14 2v6h6M8 13h8M8 17h6" strokeLinecap="round" />
        </svg>
      );
  }
}

function isRouteActive(pathname: string, item: SidebarNavItem): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function SidebarMenu({
  items,
  onNavigate,
}: {
  items: SidebarNavItem[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav aria-label="Sidebar Navigation" className="space-y-1">
      {items.map((item) => {
        const active = isRouteActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-all ${
              active
                ? "bg-indigo-50 font-semibold text-indigo-600 shadow-[inset_3px_0_0_0_#4f46e5]"
                : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="flex items-center gap-3">
              {renderIcon(item.icon, active)}
              <span>{item.label}</span>
            </span>

            {item.badge ? (
              <span className="rounded-full bg-emerald-400/90 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                {item.badge}
              </span>
            ) : (
              <svg
                className={`h-4 w-4 transition-transform ${
                  active ? "text-indigo-500" : "text-slate-300 group-hover:text-slate-500"
                }`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar({
  items = DEFAULT_SIDEBAR_ITEMS,
  userName = "Sneha Patel",
  userRole = "Administrator",
  isOpen = false,
  isCollapsed = false,
  onClose,
  onSignOut,
}: SidebarProps) {
  const initials = getInitials(userName);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-6">
      <div>
        <div className="mb-6 flex flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/70 px-4 py-5 text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-lg font-bold text-white shadow-md shadow-indigo-500/20">
            {initials}
          </div>
          <p className="text-sm font-bold text-slate-900">{userName}</p>
          <p className="mt-0.5 text-xs font-medium text-slate-500">{userRole}</p>
        </div>

        <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <Suspense
          fallback={
            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.href}
                  className="h-10 rounded-xl bg-slate-100/80"
                />
              ))}
            </div>
          }
        >
          <SidebarMenu items={items} onNavigate={onClose} />
        </Suspense>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Quick Links
          </p>
          <div className="space-y-1">
            <Link
              href="/home"
              onClick={onClose}
              className="group flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              {renderIcon("home", false)}
              <span>Portal Home</span>
            </Link>
            <Link
              href="/docs/getting-started"
              onClick={onClose}
              className="group flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              {renderIcon("docs", false)}
              <span>Documentation</span>
            </Link>
          </div>
        </div>
      </div>

      {onSignOut && (
        <button
          type="button"
          onClick={onSignOut}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Sign Out</span>
        </button>
      )}
    </div>
  );

  return (
    <>
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-200/80 bg-white transition-transform duration-200 lg:static lg:z-auto lg:shrink-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "lg:hidden" : "lg:block lg:translate-x-0"}`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}

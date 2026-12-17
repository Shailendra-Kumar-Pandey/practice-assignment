"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, type FormEvent } from "react";

export interface NavbarProps {
  brandName?: string;
  brandHref?: string;
  userName?: string;
  userRole?: string;
  searchPlaceholder?: string;
  searchTargetPath?: string;
  onToggleSidebar?: () => void;
  onSignOut?: () => void | Promise<void>;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "SP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function NavbarSearch({
  placeholder,
  targetPath,
}: {
  placeholder: string;
  targetPath: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("search") ?? "";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const trimmed = String(formData.get("search") ?? "").trim();
    if (!trimmed) {
      router.push(targetPath);
      return;
    }
    const params = new URLSearchParams();
    params.set("search", trimmed);
    router.push(`${targetPath}?${params.toString()}`);
  }

  return (
    <form
      key={urlQuery}
      onSubmit={handleSubmit}
      className="relative hidden w-64 sm:block md:w-80"
    >
      <input
        type="search"
        name="search"
        defaultValue={urlQuery}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-4 pr-10 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:text-indigo-600"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
      </button>
    </form>
  );
}

export default function Navbar({
  brandName = "Smart",
  brandHref = "/dashboard",
  userName = "Sneha Patel",
  userRole = "Administrator",
  searchPlaceholder = "Search students...",
  searchTargetPath = "/dashboard/students",
  onToggleSidebar,
  onSignOut,
}: NavbarProps) {
  const firstName = userName.split(" ")[0] || "Admin";
  const initials = getInitials(userName);

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white px-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] lg:px-6">
      <div className="flex items-center gap-3 lg:gap-5">
        <Link
          href={brandHref}
          className="flex items-center gap-2.5 lg:w-56"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-orange-400 to-indigo-600 text-white shadow-sm">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9.5 12 5l9 4.5-9 4.5L3 9.5Z" strokeLinejoin="round" />
              <path d="M7 11.7V16c2.8 2.2 7.2 2.2 10 0v-4.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            {brandName}
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>

        <Suspense
          fallback={
            <div className="hidden h-10 w-64 rounded-xl bg-slate-100 sm:block md:w-80" />
          }
        >
          <NavbarSearch
            placeholder={searchPlaceholder}
            targetPath={searchTargetPath}
          />
        </Suspense>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 md:flex">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span>English</span>
        </div>

        <Link
          href="/dashboard/students"
          aria-label="Notifications"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 1 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
            6
          </span>
        </Link>

        <Link
          href="/dashboard/teachers"
          aria-label="Faculty messages"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
            2
          </span>
        </Link>

        <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white shadow-sm">
            {initials}
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold leading-tight text-slate-800">
              {firstName}
            </p>
            <p className="text-[11px] leading-tight text-slate-500">{userRole}</p>
          </div>
        </div>

        {onSignOut && (
          <button
            type="button"
            onClick={onSignOut}
            className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            title="Sign out"
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="hidden md:inline">Sign out</span>
          </button>
        )}
      </div>
    </header>
  );
}

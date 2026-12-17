"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE, USER_COOKIE, type SessionUser } from "./session";

function formatNameFromEmail(email: string): string {
  const localPart = email.split("@")[0] ?? "Sneha Patel";
  if (localPart.toLowerCase() === "admin" || localPart.toLowerCase() === "sneha") {
    return "Sneha Patel";
  }

  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function loginAction(formData: FormData): Promise<void> {
  const rawEmail = String(formData.get("email") ?? "").trim();
  const rawPassword = String(formData.get("password") ?? "").trim();
  const remember = formData.get("remember") === "on";

  if (!rawEmail || !rawPassword) {
    redirect("/?error=missing-credentials");
  }

  const user: SessionUser = {
    name: formatNameFromEmail(rawEmail),
    email: rawEmail,
    role: "Administrator",
  };

  const cookieStore = await cookies();
  const maxAge = remember ? 60 * 60 * 24 * 7 : undefined;

  cookieStore.set(AUTH_COOKIE, "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    ...(maxAge ? { maxAge } : {}),
  });

  cookieStore.set(USER_COOKIE, JSON.stringify(user), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    ...(maxAge ? { maxAge } : {}),
  });

  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
  cookieStore.delete(USER_COOKIE);
  redirect("/");
}

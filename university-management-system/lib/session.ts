import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const AUTH_COOKIE = "ums_session";
export const USER_COOKIE = "ums_user";

export interface SessionUser {
  name: string;
  email: string;
  role: string;
}

export async function getAuthenticatedUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(AUTH_COOKIE)?.value;

  if (session !== "authenticated") {
    return null;
  }

  const rawUser = cookieStore.get(USER_COOKIE)?.value;
  if (!rawUser) {
    return {
      name: "Sneha Patel",
      email: "admin@university.edu",
      role: "Administrator",
    };
  }

  try {
    return JSON.parse(rawUser) as SessionUser;
  } catch {
    return {
      name: "Sneha Patel",
      email: "admin@university.edu",
      role: "Administrator",
    };
  }
}

export async function requireAuthenticatedUser(): Promise<SessionUser> {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect("/");
  }
  return user;
}

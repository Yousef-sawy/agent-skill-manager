// app/actions/auth.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE } from "@/app/lib/auth";

export async function logout() {
  (await cookies()).delete(AUTH_COOKIE);
  redirect("/");
}

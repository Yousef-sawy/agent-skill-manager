// app/lib/auth.ts
import "server-only";
import { cache } from "react";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "./prisma";

export const AUTH_COOKIE = "auth_token";

const expiryHours = Number(process.env.AUTH_TOKEN_EXPIRY_HOURS) || 24;

export type SessionUser = { id: number; name: string; email: string };

// Throws if the app can't sign login cookies
export function getSecret() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET must be set to at least 32 characters");
  }
  return new TextEncoder().encode(secret);
}

export function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function generateToken(userId: number) {
  return new SignJWT()
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(userId))
    .setIssuedAt()
    .setExpirationTime(`${expiryHours}h`)
    .sign(getSecret());
}

export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set(AUTH_COOKIE, token, {
    httpOnly: true, // JavaScript can't access
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: expiryHours * 60 * 60,
    path: "/",
  });
}

// Cached per request, so the header and the page share one lookup.
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(AUTH_COOKIE)?.value;
  if (!token) return null;

  await io(); // Checking the expiry reads the current time
  const secret = getSecret();
  let userId: number;
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });
    userId = Number(payload.sub);
  } catch {
    return null; // Expired or tampered token
  }
  if (!Number.isInteger(userId)) return null;

  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true },
  });
});

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

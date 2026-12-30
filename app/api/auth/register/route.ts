// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/app/lib/prisma";
import {
  generateToken,
  getSecret,
  hashPassword,
  setAuthCookie,
} from "@/app/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter your name and a valid email" },
      { status: 400 },
    );
  }
  // bcrypt only uses the first 72 bytes of a password
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return NextResponse.json(
      { error: "Password must be between 8 and 72 characters" },
      { status: 400 },
    );
  }

  // Fail before creating the account, not after
  getSecret();

  try {
    const user = await prisma.user.create({
      data: { name, email, password: await hashPassword(password) },
    });
    const response = NextResponse.json(
      { message: "Account created", user: { id: user.id, name: user.name } },
      { status: 201 },
    );
    setAuthCookie(response, await generateToken(user.id));
    return response;
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 },
      );
    }
    throw error;
  }
}

// app/components/AuthForm.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      if (response.ok) {
        // The home page shows the success message
        router.push(`/?welcome=${mode}`);
        router.refresh(); // Re-render the header with the new session
        return;
      }
      const data = await response.json().catch(() => null);
      setError(data?.error ?? "Something went wrong. Please try again.");
    } catch {
      setError("Could not reach the server. Please try again.");
    }
    setPending(false);
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="card-body gap-4"
    >
      <h1 className="card-title text-2xl">
        {isRegister ? "Create an account" : "Welcome back"}
      </h1>

      {isRegister && (
        <label className="flex flex-col gap-1">
          <span className="text-sm">Name</span>
          <input
            name="name"
            autoComplete="name"
            required
            className="input w-full"
          />
        </label>
      )}
      <label className="flex flex-col gap-1">
        <span className="text-sm">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="input w-full"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm">Password</span>
        <input
          name="password"
          type="password"
          autoComplete={isRegister ? "new-password" : "current-password"}
          minLength={isRegister ? 8 : undefined}
          required
          className="input w-full"
        />
      </label>

      <div aria-live="assertive">
        {error && <p className="alert alert-error">{error}</p>}
      </div>

      <button className="btn btn-primary" disabled={pending}>
        {pending && <span className="loading loading-spinner loading-sm"></span>}
        {pending
          ? isRegister
            ? "Creating account..."
            : "Logging in..."
          : isRegister
            ? "Register"
            : "Login"}
      </button>

      <p className="text-sm text-center">
        {isRegister ? "Already have an account? " : "New here? "}
        <Link className="link" href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Login" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}

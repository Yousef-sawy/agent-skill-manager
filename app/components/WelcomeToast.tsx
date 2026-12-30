// app/components/WelcomeToast.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const messages: Record<string, string> = {
  register: "Account created. You're now logged in!",
  login: "Login successful. Welcome back!",
};

// Removing ?welcome from the URL also hides the message
const dismiss = () => window.history.replaceState(null, "", "/");

export default function WelcomeToast() {
  const message = messages[useSearchParams().get("welcome") ?? ""];

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(dismiss, 5000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="toast toast-top toast-center top-16 z-30" role="status">
      {message && (
        <div className="alert alert-success">
          <span>{message}</span>
          <button
            className="btn btn-ghost btn-xs"
            aria-label="Dismiss"
            onClick={dismiss}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

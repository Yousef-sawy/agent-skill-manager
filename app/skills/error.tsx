// app/skills/error.tsx
"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="text-center py-16 flex flex-col items-center gap-4">
      <h2 className="text-2xl font-bold">Something went wrong!</h2>
      <p>We couldn&apos;t load this page. Please try again.</p>
      <button onClick={reset} className="btn btn-primary">
        Try again
      </button>
    </div>
  );
}

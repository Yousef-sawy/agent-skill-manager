import Link from "next/link";

// app/skills/[identifier]/not-found.tsx
export default function NotFound() {
  return (
    <section className="p-4 flex flex-col gap-4 max-w-md mx-auto text-center">
      <h1>404 - Page Not Found</h1>
      <Link href="/skills" className="btn btn-primary">
        Back to Skills
      </Link>
    </section>
  );
}

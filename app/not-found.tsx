import Link from "next/link";

export default function NotFound() {
  return (
    <section className="p-4 py-16 flex flex-col items-center gap-4 text-center">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p>We couldn&apos;t find the page you were looking for.</p>
      <Link href="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  );
}

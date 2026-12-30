import Link from "next/link";

export default function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link href={href} className="btn btn-ghost btn-sm self-start -ml-3">
      <span aria-hidden="true">←</span> Back to {label}
    </Link>
  );
}

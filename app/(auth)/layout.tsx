// app/(auth)/layout.tsx
import BackLink from "@/app/components/BackLink";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 px-4 py-8 w-full max-w-md mx-auto">
      <BackLink href="/" label="Home" />
      <div className="card bg-base-200 shadow-xl">{children}</div>
    </div>
  );
}

// app/(dashboard)/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="p-4 py-8 max-w-3xl mx-auto w-full">{children}</div>;
}

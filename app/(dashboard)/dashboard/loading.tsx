import BackLink from "@/app/components/BackLink";

export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading">
      <BackLink href="/" label="Home" />
      <div className="skeleton h-9 w-48"></div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton h-24 w-full"></div>
      ))}
    </div>
  );
}

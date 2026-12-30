import BackLink from "./BackLink";

export default function SkillFormLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Loading">
      <BackLink href="/dashboard" label="Dashboard" />
      <div className="skeleton h-9 w-48"></div>
      <div className="skeleton h-10 w-full"></div>
      <div className="skeleton h-24 w-full"></div>
      <div className="skeleton h-10 w-full"></div>
      <div className="skeleton h-64 w-full"></div>
    </div>
  );
}

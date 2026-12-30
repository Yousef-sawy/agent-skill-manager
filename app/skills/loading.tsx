// app/skills/loading.tsx
import BackLink from "@/app/components/BackLink";

export default function SkillsLoading() {
  return (
    <section
      className="p-4 py-8 flex flex-col gap-6 max-w-5xl mx-auto"
      aria-busy="true"
      aria-label="Loading skills"
    >
      <BackLink href="/" label="Home" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Skills</h1>
        <div className="skeleton h-10 w-36"></div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="card bg-base-200">
            <div className="card-body">
              <div className="skeleton h-6 w-3/4"></div>
              <div className="skeleton h-4 w-full mt-2"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

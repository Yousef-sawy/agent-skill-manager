import type { Metadata } from "next";
import Link from "next/link";
import BackLink from "@/app/components/BackLink";
import DeleteSkillButton from "@/app/components/DeleteSkillButton";
import { requireUser } from "@/app/lib/auth";
import { getUserSkills } from "@/app/lib/skills";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const skills = await getUserSkills(user.id);

  return (
    <section className="flex flex-col gap-6">
      <BackLink href="/" label="Home" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Your skills</h1>
        <Link className="btn btn-primary" href="/dashboard/skills/new">
          Create New Skill
        </Link>
      </div>

      {skills.length === 0 ? (
        <p>You haven&apos;t created any skills yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {skills.map((skill) => (
            <li key={skill.id} className="card bg-base-200">
              <div className="card-body flex-row flex-wrap items-center gap-4">
                <div className="flex-1 min-w-0">
                  <Link
                    className="card-title link-hover break-words"
                    href={`/skills/${skill.id}?from=dashboard`}
                  >
                    {skill.name}
                  </Link>
                  <div className="flex gap-2 mt-2">
                    <span className="badge badge-outline">
                      {skill.category}
                    </span>
                    <span className="badge">
                      {skill.isPublic ? "Public" : "Private"}
                    </span>
                  </div>
                </div>
                <Link
                  className="btn btn-sm"
                  href={`/dashboard/skills/${skill.id}/edit`}
                >
                  Edit
                </Link>
                <DeleteSkillButton id={skill.id} name={skill.name} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

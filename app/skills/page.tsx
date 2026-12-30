import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BackLink from "@/app/components/BackLink";
import SkillsGallery, { SkillsGrid } from "@/app/components/SkillsGallery";
import { getPublicSkills } from "@/app/lib/skills";

export const metadata: Metadata = { title: "Skills" };

export default async function SkillsPage() {
  const skills = await getPublicSkills();

  return (
    <section className="p-4 py-8 flex flex-col gap-6 max-w-5xl mx-auto">
      <BackLink href="/" label="Home" />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Skills</h1>
        <Link className="btn btn-primary" href="/dashboard/skills/new">
          Create New Skill
        </Link>
      </div>

      {skills.length === 0 ? (
        <p>No public skills yet. Be the first to create one!</p>
      ) : (
        <Suspense fallback={<SkillsGrid skills={skills} />}>
          <SkillsGallery skills={skills} />
        </Suspense>
      )}
    </section>
  );
}

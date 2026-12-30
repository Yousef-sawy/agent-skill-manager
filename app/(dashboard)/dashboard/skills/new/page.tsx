import type { Metadata } from "next";
import { createSkill } from "@/app/actions/skills";
import BackLink from "@/app/components/BackLink";
import SkillForm from "@/app/components/SkillForm";
import { requireUser } from "@/app/lib/auth";

export const metadata: Metadata = { title: "New skill" };

export default async function NewSkillPage() {
  await requireUser();

  return (
    <section className="flex flex-col gap-6">
      <BackLink href="/dashboard" label="Dashboard" />
      <h1 className="text-3xl font-bold">Create a skill</h1>
      <SkillForm
        action={createSkill}
        submitLabel="Create Skill"
        pendingLabel="Creating..."
      />
    </section>
  );
}

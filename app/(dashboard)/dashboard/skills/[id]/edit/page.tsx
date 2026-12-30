import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { updateSkill } from "@/app/actions/skills";
import BackLink from "@/app/components/BackLink";
import SkillForm from "@/app/components/SkillForm";
import { requireUser } from "@/app/lib/auth";
import { getSkill, parseSkillId } from "@/app/lib/skills";

export const metadata: Metadata = { title: "Edit skill" };

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const id = parseSkillId((await params).id);
  const skill = id ? await getSkill(id) : null;
  if (!skill || skill.authorId !== user.id) notFound();

  return (
    <section className="flex flex-col gap-6">
      <BackLink href="/dashboard" label="Dashboard" />
      <h1 className="text-3xl font-bold">Edit skill</h1>
      <SkillForm
        action={updateSkill.bind(null, skill.id)}
        initialValues={{
          name: skill.name,
          description: skill.description,
          category: skill.category,
          content: skill.content,
          isPublic: skill.isPublic,
        }}
        submitLabel="Save Changes"
        pendingLabel="Saving..."
      />
    </section>
  );
}

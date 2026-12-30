// app/actions/skills.ts
"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/app/lib/auth";
import { isCategory } from "@/app/lib/categories";
import { prisma } from "@/app/lib/prisma";
import { SKILLS_TAG } from "@/app/lib/skills";

export type SkillFormState = {
  message: string;
  values?: SkillFormValues;
};

export type SkillFormValues = {
  name: string;
  description: string;
  category: string;
  content: string;
  isPublic: boolean;
};

function readSkillForm(formData: FormData): SkillFormValues {
  const text = (key: string) => String(formData.get(key) ?? "").trim();
  return {
    name: text("name"),
    description: text("description"),
    category: text("category"),
    content: text("content"),
    isPublic: formData.get("isPublic") === "on",
  };
}

function validate(values: SkillFormValues) {
  const { name, description, category, content } = values;
  if (!name || !description || !category || !content) {
    return "Please fill in all fields";
  }
  if (name.length > 100) return "Name must be 100 characters or fewer";
  if (description.length > 500) {
    return "Description must be 500 characters or fewer";
  }
  if (!isCategory(category)) return "Please choose a category from the list";
  return null;
}

export async function createSkill(
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const user = await requireUser();
  const values = readSkillForm(formData);
  const message = validate(values);
  if (message) return { message, values };

  await prisma.skill.create({ data: { ...values, authorId: user.id } });

  updateTag(SKILLS_TAG);
  redirect("/dashboard");
}

export async function updateSkill(
  id: number,
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  const user = await requireUser();
  const values = readSkillForm(formData);
  const message = validate(values);
  if (message) return { message, values };

  // Filtering by authorId means users can only change their own skills
  const { count } = await prisma.skill.updateMany({
    where: { id: Number(id), authorId: user.id },
    data: values,
  });
  if (count === 0) return { message: "Skill not found", values };

  updateTag(SKILLS_TAG);
  redirect("/dashboard");
}

export async function deleteSkill(id: number) {
  const user = await requireUser();
  await prisma.skill.deleteMany({
    where: { id: Number(id), authorId: user.id },
  });
  updateTag(SKILLS_TAG);
}

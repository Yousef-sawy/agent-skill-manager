// app/lib/skills.ts
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "./prisma";

export const SKILLS_TAG = "skills";

// ISR with Cache Components: served from cache, revalidated every 60 seconds,
// and refreshed immediately when an action calls updateTag(SKILLS_TAG).
export async function getPublicSkills() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag(SKILLS_TAG);

  return prisma.skill.findMany({
    where: { isPublic: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      category: true,
      author: { select: { name: true } },
    },
  });
}

export function getSkill(id: number) {
  return prisma.skill.findUnique({
    where: { id },
    include: { author: { select: { name: true } } },
  });
}

export function getUserSkills(authorId: number) {
  return prisma.skill.findMany({
    where: { authorId },
    orderBy: { updatedAt: "desc" },
  });
}

// Route params are strings; anything that isn't a valid database id is null.
export function parseSkillId(value: string) {
  const id = Number(value);
  return /^\d+$/.test(value) && id > 0 && id <= 2147483647 ? id : null;
}

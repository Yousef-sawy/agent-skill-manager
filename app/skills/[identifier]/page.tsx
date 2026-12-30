import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BackLink from "@/app/components/BackLink";
import MarkdownContent from "@/app/components/MarkdownContent";
import { getCurrentUser } from "@/app/lib/auth";
import { isCategory } from "@/app/lib/categories";
import { getSkill, parseSkillId } from "@/app/lib/skills";
import SkillLoading from "./loading";

type SkillPageProps = {
  params: Promise<{
    identifier: string;
  }>;
  searchParams: Promise<{
    from?: string | string[];
    category?: string | string[];
  }>;
};

export default function SkillPage({ params, searchParams }: SkillPageProps) {
  return (
    <Suspense fallback={<SkillLoading />}>
      <SkillDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });

async function SkillDetails({ params, searchParams }: SkillPageProps) {
  const id = parseSkillId((await params).identifier);
  const [skill, user] = await Promise.all([
    id ? getSkill(id) : null,
    getCurrentUser(),
  ]);

  // Private skills are only visible to their author
  const isAuthor = skill !== null && skill.authorId === user?.id;
  if (!skill || (!skill.isPublic && !isAuthor)) notFound();

  // Go back to where the visitor came from, keeping their category filter
  const { from, category } = await searchParams;
  const fromDashboard = from === "dashboard";
  const skillsHref =
    typeof category === "string" && isCategory(category)
      ? `/skills?${new URLSearchParams({ category })}`
      : "/skills";

  return (
    <article className="p-4 py-8 flex flex-col gap-4 max-w-3xl mx-auto">
      {fromDashboard ? (
        <BackLink href="/dashboard" label="Dashboard" />
      ) : (
        <BackLink href={skillsHref} label="Skills" />
      )}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="text-3xl font-bold break-words min-w-0">{skill.name}</h1>
        {isAuthor && (
          <Link
            className="btn btn-sm"
            href={`/dashboard/skills/${skill.id}/edit`}
          >
            Edit
          </Link>
        )}
      </div>
      <p className="text-lg break-words">{skill.description}</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="badge badge-outline">{skill.category}</span>
        {!skill.isPublic && <span className="badge">Private</span>}
        <span>by {skill.author.name}</span>
        <span>Created {formatDate(skill.createdAt)}</span>
        <span>Updated {formatDate(skill.updatedAt)}</span>
      </div>
      <div className="divider my-0"></div>
      <MarkdownContent>{skill.content}</MarkdownContent>
    </article>
  );
}

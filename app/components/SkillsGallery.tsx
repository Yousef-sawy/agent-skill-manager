// app/components/SkillsGallery.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, isCategory } from "@/app/lib/categories";

type GallerySkill = {
  id: number;
  name: string;
  description: string;
  category: string;
  author: { name: string };
};

// The choice lives in the URL, so it can be shared and survives a refresh
function selectCategory(category: string) {
  const query = category ? `?${new URLSearchParams({ category })}` : "";
  window.history.replaceState(null, "", `/skills${query}`);
}

export default function SkillsGallery({ skills }: { skills: GallerySkill[] }) {
  const param = useSearchParams().get("category") ?? "";
  return (
    <SkillsGrid skills={skills} category={isCategory(param) ? param : ""} />
  );
}

// Also used on its own as the fallback until the URL can be read
export function SkillsGrid({
  skills,
  category = "",
}: {
  skills: GallerySkill[];
  category?: string;
}) {
  const visible = category
    ? skills.filter((skill) => skill.category === category)
    : skills;
  const query = category ? `?${new URLSearchParams({ category })}` : "";

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2">
          <span className="text-sm">Category</span>
          <select
            className="select w-52"
            value={category}
            onChange={(event) => selectCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <p className="text-sm" role="status">
          {visible.length} {visible.length === 1 ? "skill" : "skills"}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-start gap-4">
          <p>No public skills in {category} yet.</p>
          <button className="btn btn-sm" onClick={() => selectCategory("")}>
            Show all categories
          </button>
        </div>
      ) : (
        <ul className="grid md:grid-cols-3 gap-6">
          {visible.map((skill) => (
            <li key={skill.id}>
              <Link
                href={`/skills/${skill.id}${query}`}
                className="card bg-base-200 h-full hover:bg-base-300 transition-colors"
              >
                <div className="card-body">
                  <h2 className="card-title break-words">{skill.name}</h2>
                  <p className="line-clamp-3 break-words">
                    {skill.description}
                  </p>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="badge badge-outline">
                      {skill.category}
                    </span>
                    <span>by {skill.author.name}</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

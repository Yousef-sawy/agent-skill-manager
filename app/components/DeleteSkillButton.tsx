// app/components/DeleteSkillButton.tsx
"use client";

import { useTransition } from "react";
import { deleteSkill } from "@/app/actions/skills";

export default function DeleteSkillButton({
  id,
  name,
}: {
  id: number;
  name: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      className="btn btn-sm btn-error btn-outline"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
        startTransition(() => deleteSkill(id));
      }}
    >
      {pending ? "Deleting..." : "Delete"}
    </button>
  );
}

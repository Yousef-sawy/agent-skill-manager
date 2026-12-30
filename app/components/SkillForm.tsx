// app/components/SkillForm.tsx
"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { SkillFormState, SkillFormValues } from "@/app/actions/skills";
import RichTextEditor from "@/app/components/RichTextEditor";
import { CATEGORIES, isCategory } from "@/app/lib/categories";

type SkillFormProps = {
  action: (state: SkillFormState, formData: FormData) => Promise<SkillFormState>;
  initialValues?: SkillFormValues;
  submitLabel: string;
  pendingLabel: string;
};

export default function SkillForm({
  action,
  initialValues,
  submitLabel,
  pendingLabel,
}: SkillFormProps) {
  const [state, formAction, pending] = useActionState(action, { message: "" });
  // After a validation error, keep what the user typed
  const values = state.values ?? initialValues;
  const category =
    values && isCategory(values.category) ? values.category : "";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm">Name</span>
        <input
          name="name"
          maxLength={100}
          required
          defaultValue={values?.name}
          className="input w-full"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm">Description</span>
        <textarea
          name="description"
          rows={3}
          maxLength={500}
          required
          defaultValue={values?.description}
          className="textarea w-full"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm">Category</span>
        {/* The key makes React keep the choice when the form resets */}
        <select
          key={category}
          name="category"
          required
          defaultValue={category}
          className="select w-full"
        >
          <option value="" disabled>
            Choose a category
          </option>
          {CATEGORIES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <RichTextEditor
        name="content"
        label="Content"
        defaultValue={values?.content}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isPublic"
          defaultChecked={values?.isPublic ?? true}
          className="checkbox checkbox-primary"
        />
        <span>Show in the public gallery</span>
      </label>

      <p aria-live="polite" className="text-error text-sm">
        {state.message}
      </p>

      <div className="flex gap-2 justify-end">
        <Link className="btn btn-ghost" href="/dashboard">
          Cancel
        </Link>
        <button className="btn btn-primary" disabled={pending}>
          {pending ? pendingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}

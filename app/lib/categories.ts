// app/lib/categories.ts
export const CATEGORIES = [
  "Development",
  "Testing",
  "Design",
  "Writing",
  "Productivity",
  "Research",
  "Data & Analytics",
  "Marketing",
  "Other",
] as const;

export function isCategory(value: string) {
  return (CATEGORIES as readonly string[]).includes(value);
}

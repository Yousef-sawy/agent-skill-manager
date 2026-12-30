// app/skills/create/page.tsx
import { redirect } from "next/navigation";

// Creating skills now needs an account, so the form lives in the dashboard.
export default function CreateSkillPage() {
  redirect("/dashboard/skills/new");
}

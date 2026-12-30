import type { Metadata } from "next";
import BackLink from "@/app/components/BackLink";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <article className="prose mx-auto p-4 py-8">
      <div className="not-prose mb-6">
        <BackLink href="/" label="Home" />
      </div>
      <h1>About</h1>
      <p>
        Agent Skill Manager is a place to write, organise and share skills for
        AI agents. A skill is a set of Markdown instructions that teaches an
        agent how to do a specific task.
      </p>
      <h2>Built with</h2>
      <ul>
        <li>Next.js and React</li>
        <li>Tailwind CSS and daisyUI</li>
        <li>Prisma and PostgreSQL</li>
      </ul>
    </article>
  );
}

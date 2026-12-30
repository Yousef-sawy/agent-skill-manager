// Adds example skills to an empty gallery. Run with: npx prisma db seed
import "dotenv/config";
import { randomBytes } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const skills = [
  {
    name: "Code Reviewer",
    description: "Reviews a pull request and points out bugs before style.",
    category: "Development",
    content:
      "# Code Reviewer\n\n1. Read the whole diff before commenting.\n2. Look for **bugs and security problems** first.\n3. Suggest a fix for every problem you raise.\n",
  },
  {
    name: "Commit Message Writer",
    description: "Turns staged changes into a clear commit message.",
    category: "Development",
    content:
      "# Commit Message Writer\n\n- Start with a verb, such as `Add` or `Fix`.\n- Keep the first line under 50 characters.\n- Explain **why** the change was made.\n",
  },
  {
    name: "Meeting Summarizer",
    description: "Condenses meeting notes into decisions and action items.",
    category: "Productivity",
    content:
      "# Meeting Summarizer\n\n## Output\n\n- **Decisions:** what was agreed\n- **Actions:** who does what, and by when\n- **Open questions:** what still needs an answer\n",
  },
];

try {
  if ((await prisma.skill.count()) > 0) {
    console.log("The database already has skills, so nothing was added.");
  } else {
    // Nobody knows this password, so the example account can't be logged into
    const password = await bcrypt.hash(randomBytes(32).toString("hex"), 10);
    const author = await prisma.user.upsert({
      where: { email: "examples@example.com" },
      update: {},
      create: { email: "examples@example.com", name: "Example Author", password },
    });
    await prisma.skill.createMany({
      data: skills.map((skill) => ({ ...skill, authorId: author.id })),
    });
    console.log(`Added ${skills.length} example skills.`);
  }
} finally {
  await prisma.$disconnect();
}

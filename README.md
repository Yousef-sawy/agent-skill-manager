# Agent Skill Manager

A web app for writing, organising and sharing **skills** for AI agents. A skill is a set of Markdown instructions that teaches an agent how to do one task, such as reviewing code or summarising a meeting.

Built with Next.js 16, React 19, PostgreSQL, Prisma 7, Tailwind CSS and daisyUI.

**[Try the live app](https://agent-skill-manager-mauve.vercel.app)**

| Dark theme | Light theme |
| --- | --- |
| ![Home page in the dark theme](docs/home-dark.jpg) | ![Home page in the light theme](docs/home-light.jpg) |

## Contents

- [Features](#features)
- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [Commands](#commands)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Making common changes](#making-common-changes)
- [Deploying to Vercel](#deploying-to-vercel)
- [Troubleshooting](#troubleshooting)

## Features

- **Accounts:** register, log in and log out.
- **Skills:** create, edit and delete your own, either public or private.
- **Word-style editor:** format text with buttons or shortcuts. Skills are saved as Markdown.
- **Public gallery:** browse everyone's public skills and filter them by category.
- **Themes:** switch between dark and light. The choice is remembered.
- **Mobile layout:** the header links collapse into a menu on small screens.

## Quick start

You need [Node.js 22 or newer](https://nodejs.org) and [Docker Desktop](https://www.docker.com/products/docker-desktop/), which runs the local database.

**1. Get the code and install packages**

```bash
git clone https://github.com/Yousef-sawy/agent-skill-manager.git
cd agent-skill-manager
npm install
```

**2. Create your settings file**

Copy `.env.example` to a new file named `.env`. Then generate a secret and paste it in as `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**3. Start the database and create its tables**

```bash
docker compose up -d --wait
npx prisma migrate dev
```

**4. Add example skills (optional)**

```bash
npx prisma db seed
```

**5. Run the app**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and register an account.

## Environment variables

| Name | Required | What it does |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Address of the PostgreSQL database |
| `AUTH_SECRET` | Yes | Signs the login cookie. At least 32 characters, and different for every environment |
| `AUTH_TOKEN_EXPIRY_HOURS` | No | How long a login lasts. Defaults to 24 |
| `DATABASE_URL_UNPOOLED` | No | Direct database address for migrations, if `DATABASE_URL` goes through a connection pool |

Never commit `.env`. It is already in `.gitignore`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the app for development |
| `npm run build` | Builds the production version. The database must be running |
| `npm start` | Runs the production version |
| `npm run lint` | Checks the code for problems |
| `npx prisma studio` | Opens a visual editor for the database |
| `npx prisma migrate dev --name <name>` | Updates the database after you change the schema |
| `npx prisma db seed` | Adds example skills if there are none |
| `docker compose down` | Stops the database and keeps its data. Adding `-v` deletes the data |

## How it works

```mermaid
flowchart LR
    Browser -->|opens a page| Pages[Server Components]
    Browser -->|register or log in| API[API routes]
    Browser -->|create, edit, delete, log out| Actions[Server Actions]
    Pages --> Prisma
    API --> Prisma
    Actions --> Prisma
    Prisma --> DB[(PostgreSQL)]
```

### Pages

| Address | Who can see it | What it shows |
| --- | --- | --- |
| `/` | Everyone | Landing page |
| `/skills` | Everyone | Public skills, filtered with `?category=` |
| `/skills/[identifier]` | Everyone, or only the author if private | One skill |
| `/about` | Everyone | About the app |
| `/login`, `/register` | Everyone | Account forms |
| `/dashboard` | Logged-in users | Your own skills |
| `/dashboard/skills/new` | Logged-in users | Create a skill |
| `/dashboard/skills/[id]/edit` | The skill's author | Edit a skill |

### Logging in

1. The form sends the email and password to `/api/auth/login` or `/api/auth/register`.
2. Passwords are stored as bcrypt hashes, never as plain text.
3. The server replies with a signed token (JWT) in an `httpOnly` cookie, which JavaScript in the browser can't read.
4. On later requests, `getCurrentUser()` in `app/lib/auth.ts` checks the token and loads the user. `requireUser()` does the same and sends visitors who aren't logged in to `/login`.

### Creating and editing skills

The forms call Server Actions in `app/actions/skills.ts`. Each one checks who is logged in, validates the input and saves it. Updates and deletes also match on the author, so users can only change their own skills.

### The editor

The editor (Tiptap) shows formatted text, while a hidden form field holds the same content as Markdown. When a skill is displayed, the Markdown is turned into HTML and anything unsafe, such as scripts, is removed. `<u>` is allowed because Markdown has no underline.

### Caching

The gallery is cached and refreshed at most once a minute. Creating, editing or deleting a skill clears that cache at once, so changes made in the app show up straight away. Changes made directly in the database can take about a minute.

### Database

```mermaid
erDiagram
    User ||--o{ Skill : writes
    User {
        int id
        string email
        string password
        string name
        datetime createdAt
    }
    Skill {
        int id
        string name
        string description
        string category
        string content
        boolean isPublic
        int authorId
        datetime createdAt
        datetime updatedAt
    }
```

## Project structure

```text
app/
  (auth)/         Login and register pages
  (dashboard)/    Pages for logged-in users
  actions/        Server Actions: save skills, log out
  api/auth/       Login and register API routes
  components/     Header, forms, editor, gallery and other shared parts
  lib/            Database, login, category and skill helpers
  skills/         Public gallery and skill pages
  globals.css     Theme colours
prisma/
  schema.prisma   Database tables
  migrations/     History of database changes
  seed.mjs        Example skills
docker-compose.yml    Local PostgreSQL
prisma7.config.ts     Prisma settings
```

## Making common changes

- **Add a category:** edit the list in `app/lib/categories.ts`. The form and the gallery filter both use it.
- **Change the colours:** edit the two themes in `app/globals.css`.
- **Add a field to skills:** add it to `prisma/schema.prisma`, run `npx prisma migrate dev --name <name>`, then update `app/actions/skills.ts` and `app/components/SkillForm.tsx`.

## Deploying to Vercel

1. Push the project to GitHub and import the repository in [Vercel](https://vercel.com/new).
2. Add a PostgreSQL database, for example Neon from Vercel's **Storage** tab, and connect it to the project. This sets `DATABASE_URL`.
3. Add `AUTH_SECRET` under **Settings → Environment Variables**, using a new random value.
4. Deploy.

Vercel runs the `vercel-build` script, which updates the database tables and then builds the app. The database must be connected before the first deploy, because the build reads the public gallery.

Preview deployments run migrations too. When connecting Neon, tick **Preview** under "Create database branch for deployment" so they use a copy instead of the live data.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Pages show an error, or login fails with a server error | Check that Docker Desktop is running, then run `docker compose up -d` |
| `AUTH_SECRET must be set` | Add `AUTH_SECRET` to `.env` and restart the app |
| `The table ... does not exist` | Run `npx prisma migrate dev` |
| Port 5432 is already in use | Stop the other PostgreSQL, or change the port in `docker-compose.yml` and `DATABASE_URL` |
| Login doesn't last with `npm start` on a network address | Use `localhost` or HTTPS. The production cookie isn't sent over plain HTTP |

## Credits

Based on the [Next.js in 90 minutes](https://github.com/AhsanAyaz/nextjs-in-90) tutorial by Muhammad Ahsan Ayaz.

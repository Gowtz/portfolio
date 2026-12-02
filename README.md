# Gowtham V — Portfolio

Personal portfolio of **Gowtham V**, Software & AI Engineer & Builder. Showcases selected engineering projects with technical case studies, capabilities, experience, and engineering notes.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Motion & Smooth Scroll**: GSAP & Lenis
- **Icons**: Lucide React
- **Content**: Markdown with YAML frontmatter via `gray-matter`

## Content Architecture

Blog posts and project case studies are authored as Markdown files with YAML frontmatter under `src/content/`:

- **Blog Posts** (`src/content/blog/*.md`) — rendered at `/blog` and `/blog/[slug]`
  - Frontmatter properties: `slug`, `title`, `excerpt`, `publishedAt`, `readingTime`, `category`, `tags`, `featured`, `draft`
- **Project Case Studies** (`src/content/projects/*.md`) — rendered on `/` and `/work/[slug]`
  - Frontmatter properties: `id`, `slug`, `number`, `title`, `category`, `shortDescription`, `description`, `featured`, `year`, `role`, `status`, `technologies`, `images`, `links`, `caseStudy`
- **Site Metadata & Sections** (`src/content/`) — `profile.ts`, `capabilities.ts`, `experience.ts`, `interests.ts`, `exploring.ts`, `navigation.ts`

## Project Structure

```text
src/
├── app/
│   ├── page.tsx            # Home page
│   ├── blog/               # Engineering notes index & [slug] pages
│   └── work/[slug]/        # Project case study pages
├── components/             # UI sections, navigation, cursor, and markdown renderer
├── content/                # Markdown collections (blog/, projects/) & typed site data
└── lib/                    # Markdown loader, animation helpers, and utilities
```

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site locally.

### Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — start the production server
- `pnpm lint` — run ESLint

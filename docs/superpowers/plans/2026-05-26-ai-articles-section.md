# AI Articles Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 100 SEO-friendly AI tool articles to the static AI Navigator site and expose them through a browsable articles section.

**Architecture:** Generate Markdown source files, article metadata, a static articles listing page, and one standalone HTML page per article. Update the homepage navigation to link to the new articles section while keeping the existing static site simple and dependency-free.

**Tech Stack:** Static HTML, CSS, JavaScript, Node.js generation script, Markdown source files.

---

### Task 1: Content Generation

**Files:**
- Create: `scripts/generate-articles.mjs`
- Create: `content/articles/*.md`
- Create: `content/articles/index.json`
- Create: `articles/*.html`
- Create: `articles/index.html`

- [ ] Build a Node.js generator with a curated list of 100 AI tool SEO topics.
- [ ] Generate one Markdown file per topic with frontmatter, SEO title, meta description, keywords, and about 800 Chinese characters of body copy.
- [ ] Generate one static HTML article page per Markdown file.
- [ ] Generate a static articles listing page with search-ready summaries and category filters.
- [ ] Run `node scripts/generate-articles.mjs`.

### Task 2: Site Integration

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `README.md`

- [ ] Add an “AI 文章” navigation link on the homepage.
- [ ] Add a homepage article teaser band linking to `articles/index.html`.
- [ ] Add CSS for article list cards, article pages, prose content, breadcrumbs, and metadata.
- [ ] Update README with article generation and deployment notes.

### Task 3: Verification And Publish

**Files:**
- Modify: generated content and static pages

- [ ] Run `node --check app.js`.
- [ ] Run `node scripts/generate-articles.mjs` and verify exactly 100 Markdown files and 100 HTML article pages.
- [ ] Start a local server and verify homepage, article index, and an article page.
- [ ] Commit changes.
- [ ] Push to GitHub.
- [ ] Deploy to Vercel production and verify the live URL.

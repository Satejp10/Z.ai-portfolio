# Project Log — Z.ai Portfolio (Terminal Style)

> **Purpose of this file:** A running memory/handoff log for the "Z.ai-portfolio" project.
> Paste it into claude.ai (or any AI assistant) to restore full context. Keep it updated
> by appending to the **Session History** section after each working session.

---

## TL;DR (current state as of 2026-06-02)

- A standalone, runnable **Next.js 16** site that renders **one** design style ("Terminal")
  from a larger 6-style portfolio for **Satej Patil (AI Product Manager)**.
- **Live site:** https://satejp10.github.io/Z.ai-portfolio/
- **GitHub repo:** https://github.com/Satejp10/Z.ai-portfolio (PUBLIC)
- Deploys automatically via GitHub Actions on every push to `main`.
- Latest commit: `51c60a8` — "Configure static export + GitHub Pages deploy workflow".
- A dark-mode toggle was attempted, disliked, and **fully reverted**. Repo is clean.

---

## Owner / contact

- **Name:** Satej Patil
- **Role:** AI Product Manager, Chicago, IL
- **Email:** satejp10@gmail.com
- **GitHub:** https://github.com/Satejp10
- **Certifications:** CSPO, CBAP

---

## Origin

- Source was a tarball: `workspace-00e50e6b-acfd-4013-8d15-16e5fcca789f.tar`
  (a full Next.js portfolio with 6 switchable styles: Minimalist, Bento Grid, Terminal,
  Magazine, Brutalist, Glassmorphism).
- Extracted locally to: `C:\My apps\Claude's playground\Z.AI\portfolio_extracted\`
- User chose to extract **only the Terminal style** and ship it as its own runnable site.

## The "Terminal" style — what it is

- Hacker/CLI aesthetic: terminal-window chrome (traffic-light dots), monospace type,
  green/cyan accents, typewriter animations, scanline overlay.
- Sections rendered as fake terminal commands: `whoami`, `cat about.txt`, `ls -la skills/`,
  `git log --oneline --graph` (experience), `systemstats --report` (metrics),
  `cat projects/README.md`, `cat education.conf`, `cat certs.pem`,
  `netstat -an | grep ESTABLISHED` (contact).
- Built with React 19 + Framer Motion. All resume content lives in `data.ts`.
- **Note:** The component file already defines BOTH light (`:root`) and dark (`.dark`)
  CSS variable palettes via an inline `<style>` block — but nothing toggles the `.dark`
  class, so the site currently always renders in the light palette.

---

## Repository layout (local: `zai-portfolio-push/`)

```
zai-portfolio-push/
├─ .github/workflows/deploy.yml      # GitHub Pages build + deploy (Actions)
├─ public/.nojekyll
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                   # fonts (Geist/Geist Mono) + metadata
│  │  ├─ page.tsx                     # renders <TerminalStyle />
│  │  └─ globals.css                  # Tailwind v4 + theme tokens
│  └─ components/portfolio/
│     ├─ TerminalStyle.tsx            # the portfolio component (self-contained CSS)
│     └─ data.ts                      # all resume content (edit here to update site)
├─ next.config.ts                     # static export config (see below)
├─ tailwind.config.ts
├─ postcss.config.mjs
├─ tsconfig.json
├─ package.json
└─ README.md
```

- **Dependencies (trimmed to only what Terminal needs):** next ^16, react 19, react-dom 19,
  framer-motion ^12. Dev: tailwindcss v4, @tailwindcss/postcss, tailwindcss-animate,
  typescript, @types/*.
- `data.ts` is the single source of truth for content (name, summary, skills, experience,
  projects, education, certifications, metrics).

## Key config facts (important for GitHub Pages)

- `next.config.ts` uses **static export** for Pages:
  - `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`
  - `basePath` / `assetPrefix` = `/Z.ai-portfolio` **only in production**
    (so `npm run dev` still works at `/`, and prod assets resolve on the subpath).
- `public/.nojekyll` prevents Jekyll from stripping the `_next/` folder.
- Build output goes to `out/`; the workflow uploads that as the Pages artifact.
- GitHub Pages is configured with **build_type = workflow** (GitHub Actions source).
- Repo had to be made **public** because GitHub Pages free tier requires it.

## How to run / deploy

```bash
cd zai-portfolio-push
npm install        # or bun install
npm run dev        # local dev at http://localhost:3000
npm run build      # static export to ./out
```

- **To deploy:** just `git push origin main`. The Actions workflow rebuilds and redeploys
  (build ~25s, deploy ~10s). No manual steps.
- **To edit content:** change `src/components/portfolio/data.ts`, commit, push.

---

## Decisions & preferences (remember these)

- User wanted ONLY the Terminal style shipped (not all 6).
- User wanted it **fully runnable**, not just a code snippet.
- User was OK making the repo public in order to use GitHub Pages.
- **Dark-mode toggle: user tried it and did NOT like it ("not suiting well") — reverted.**
  If revisiting, do something lighter-touch (e.g. tweak palette only) and preview before
  committing. The dark palette that was tested: bg `#050505`/`#0c0c0c`, green fg `#33ff77`,
  accents `#00ff7f` / `#22d3ee`.
- Repo name note: user asked for "Z.ai portfolio" but GitHub disallows spaces, so it is
  `Z.ai-portfolio`. URL path is case/dot-sensitive: `/Z.ai-portfolio/`.

## Known minor issues / future ideas (not blocking)

- Actions workflow logs a deprecation warning: actions will move Node 20 → Node 24 by
  Sept 2026. Works fine today; bump action versions eventually.
- Possible future work: custom domain; wire up the other 5 styles with a switcher;
  retry dark mode with a gentler approach.

---

## Session History

### Session 1 — 2026-06-02
- Extracted the portfolio tarball; identified it as a Next.js 16 / React 19 / Tailwind v4
  6-style portfolio.
- Extracted only `TerminalStyle.tsx`; created GitHub repo `Satejp10/Z.ai-portfolio`
  (initially private) and pushed the single file.
- Explained the file's dependencies (needs `data.ts`, react, framer-motion, host project).
- Built a minimal but complete runnable Next.js project around the Terminal style;
  verified `npm install` + `npm run build` succeed; pushed (commit `37cf472`).
- Configured static export + GitHub Pages Actions workflow; made repo public; enabled
  Pages; pushed (commit `51c60a8`); deployment succeeded; verified live URL returns 200.
- Attempted to add a dark-mode toggle (toggle button + no-flash inline script + palette
  polish). Previewed in browser. User disliked it → **fully reverted to `51c60a8`**.
  Working tree clean; live site never changed by the experiment.

<!-- Append new sessions below this line:
### Session N — YYYY-MM-DD
- ...
-->
```


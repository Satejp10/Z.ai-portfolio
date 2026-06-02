# Z.ai Portfolio — Terminal Style

A single-page portfolio for **Satej Patil (AI Product Manager)** rendered in the
**Terminal** design style — a hacker/CLI aesthetic with a terminal window chrome,
monospace type, and green/cyan accents.

This is the standalone, runnable extract of the `TerminalStyle` component from the
larger 6-style Z.ai portfolio project.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- [Framer Motion](https://www.framer.com/motion/) for animations

## Getting started

Install dependencies and run the dev server:

```bash
# with bun
bun install
bun dev

# or with npm
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
src/
  app/
    layout.tsx        # root layout, fonts, metadata
    page.tsx          # renders <TerminalStyle />
    globals.css       # Tailwind v4 + theme tokens
  components/
    portfolio/
      TerminalStyle.tsx  # the terminal-style portfolio component
      data.ts            # resume content (name, experience, projects, etc.)
```

## Editing content

All resume content lives in [`src/components/portfolio/data.ts`](src/components/portfolio/data.ts).
Edit that file to update your name, summary, skills, experience, projects,
education, certifications, and metrics.

# Portfolio

Personal portfolio and resume site for Anita Leung, covering AI automation, workflow improvement, training, change management and communications work.

Built with [Astro](https://astro.build).

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:4321.

## Where to edit

| What | File |
| --- | --- |
| Name, headline, intro, contact links, resume file | `src/data/site.ts` |
| "What I do" focus areas | `src/data/site.ts` (`focusAreas`) |
| Work history and skills | `src/data/experience.ts` |
| Projects / case studies | `src/content/projects/*.md` (one file per project) |
| Colors and fonts | `src/styles/global.css` |
| Resume PDF | drop it in `public/` and set `resumeFile` in `src/data/site.ts` |

### Adding a project

Copy one of the files in `src/content/projects/`, rename it (the file name becomes the URL) and edit the top section:

- `categories`: any of AI automation, Workflow improvement, Training, Change management, Communications
- `featured: true` shows it on the home page
- `order` sets the order (lower first)
- `draft: true` hides it

## Build

```bash
npm run build
```

The static site is written to `dist/`.

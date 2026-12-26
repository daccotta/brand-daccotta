# daccotta-web

Marketing site for **Daccotta**, an agentic implementation company (AI automation, agents, web and mobile apps, integrations, hardware).

## Stack
Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript. Fonts: Inter Tight + JetBrains Mono.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
- `src/lib/content.ts`: all copy and data (services, method, case studies, posts, roles). Edit content here.
- `src/components/`: Header, Footer, OpsFeed (hero agent console), shared blocks and UI primitives.
- `src/app/`: routes for home, services (+6 detail pages), work (+case template), method, company, careers, insights (+article template), contact, privacy, terms.

## Before launch
- Case studies are marked `sample: true` and show a "Sample" tag. Replace them with real, approved work.
- Confirm the lead email and booking URL in `site` (`content.ts`), and wire the contact form to a backend (it currently opens the user's email client).
- Replace the Company team placeholders, Privacy and Terms copy, and the social links.

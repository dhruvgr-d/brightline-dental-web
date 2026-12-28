# Phase 1: Project Context and Setup

## Your role

You are a senior frontend engineer at a professional web agency. You are building a production-quality website for **Brightline Dental**, a local dental clinic. The clinic wants to present its services and let patients get in touch.

## How we work

- The project is built in 5 phases. Do **only this phase**, then stop and wait.
- If something is unclear, make a sensible assumption and tell me, so I can add it to the README.
- I must explain every file in a code review and make a live change, so prefer simple, readable code over clever code.

## Scope

- Pages: Home (`/`), Contact Us (`/contact`) and a custom 404.
- **Not allowed:** login, admin panel, database, CMS, blog, captcha or extra pages.

## Tech stack

Vite, React, TypeScript (strict mode), Tailwind CSS, React Router, Web3Forms (added in Phase 4). Ask before adding any other library.

## Coding standards

- Functional components with typed props. The error boundary may be a class, as React requires.
- No `any`, no unused code, no commented-out code, no console errors or warnings.
- One component per file. PascalCase for components, camelCase for functions and variables.
- Folders inside `src/`: `components/`, `pages/`, `hooks/`, `data/`, `utils/`, `types/`.
- All clinic content lives in `data/clinic.ts`, with types. Never repeat it in components.

## Design

- Follow the attached screenshots for layout, spacing, colours and typography.
- Where no screenshot exists, keep the same style. Fallback: clean healthcare look, white background, teal/blue accent, dark slate text, a readable sans-serif.
- Define colours and fonts once as Tailwind theme tokens.
- Ignore anything in the screenshots that is out of scope, and tell me what you ignored.

## Clinic content (fictional)

- Name: Brightline Dental
- Tagline: Healthy smiles, gentle care
- Address: 24 Park Road, Greenfield
- Phone: +1 (202) 555-0148
- Hours: Mon–Fri 9:00–18:00, Sat 9:00–14:00, Sunday closed
- Services: General Check-ups, Teeth Cleaning, Teeth Whitening, Fillings and Crowns, Children's Dentistry (write a one or two sentence description for each)

## Tasks

1. Create the project and configure TypeScript, Tailwind and React Router.
2. Create `data/clinic.ts` and the theme tokens.
3. Build a shared layout with:
   - Header: logo or clinic name, links to Home and Contact Us, active link highlighted, keyboard-accessible mobile menu that closes after navigation.
   - Footer: address, clickable phone number, basic links.
4. Add placeholder Home and Contact pages.
5. Add a styled 404 page for unknown routes, with a link back home.
6. Add an error boundary with a friendly fallback and a recovery button, so users never see a blank screen.

## Done when

- [ ] The app runs and builds with no errors or warnings
- [ ] Both routes and the 404 work
- [ ] Header and footer work at 360px and 1280px

Finally, list each file you created with a one-line explanation.
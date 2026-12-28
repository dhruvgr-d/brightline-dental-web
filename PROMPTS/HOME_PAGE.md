# Phase 2: Home Page

Read the existing code first and follow the standards from Phase 1. Build **only** the Home page, using the attached Home screenshots as the design reference.

## Sections, in order

1. **Hero**
   - Clear headline and one short supporting line
   - Call-to-action button such as "Book a Visit", linking to `/contact` with React Router (no full page reload)
2. **Services**
   - At least 4 services, each with a name and short description
   - A reusable `ServiceCard`, rendered by mapping over `data/clinic.ts`
   - 1 column on mobile, 2 on tablet, 3 on desktop unless the screenshot differs
3. **About the clinic**
   - A short, warm, professional paragraph about gentle and patient-focused care
   - Do not invent awards, reviews, statistics or doctor credentials

## Quality requirements

- One `h1`, then headings in logical order
- Visible hover and keyboard focus states
- Good colour contrast, and alt text on any meaningful image
- No broken images or hotlinked stock photos. Use local assets or simple CSS/SVG
- Do not change unrelated files

## Done when

- [ ] No horizontal scrolling at 360px, 768px or 1280px
- [ ] The button opens the Contact page
- [ ] Adding a service to `data/clinic.ts` shows it without editing any component
- [ ] No console errors

Finally, explain each file you added or changed in simple words.
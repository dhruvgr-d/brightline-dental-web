# Phase 5: Review, Testing.

Act as a strict senior code reviewer. First **list the problems** you find, then fix them. Do not add features.

## Review checklist

- Only Home, Contact Us and 404 exist
- Home has header, hero with button, at least 4 services, About and footer
- Contact page has all four fields, inline errors, loading, success and failure states, and clinic details with hours
- Error boundary works (test it with a temporary thrown error, then remove it)
- No console errors or warnings in normal use
- Responsive at 360px, 768px and 1280px
- Keyboard navigation and focus states work
- No `any`, dead code, commented-out code, unused dependencies or committed `.env`
- Production build passes
- Refreshing `/contact` works after deployment (add the rewrite rule the host needs)
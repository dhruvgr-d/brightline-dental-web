# Brightline Dental

A small website for Brightline Dental, with a Home page and a Contact Us page.

## Setup

1. Install Node.js 20.19 or newer.
2. Install dependencies:

```bash
npm install
```

3. Copy the example environment file and add your Web3Forms access key:

```bash
copy .env.example .env
```

On macOS or Linux, use `cp .env.example .env`.

4. Start the development server:

```bash
npm run dev
```

5. Build and preview the production site:

```bash
npm run build
npm run preview
```

Refreshing `/contact` works on the Vite dev server and on `npm run preview`. For a deployed static host, the host must serve `index.html` for `/contact`. This project includes:

- `public/_redirects` for Netlify and Cloudflare Pages
- `vercel.json` for Vercel
- a production `404.html` copy of `index.html` for hosts such as GitHub Pages

## Environment variables

| Name | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms access key used by the contact form. Vite reads it when the dev server or build starts, so restart after changing `.env`. |

`.env` is gitignored. Do not commit a real access key.

## Folder structure

```text
public/           Static files, including the favicon and SPA redirect rule
src/components/   Reusable UI, including layout, form fields, and the error boundary
src/data/         Clinic content
src/hooks/        Page title and contact form state
src/pages/        Home, Contact Us, and the custom 404 page
src/types/        Clinic data types
src/utils/        Form validation and the Web3Forms request
```

## Why Web3Forms

The contact form posts directly from the browser to Web3Forms. The site does not need its own backend, database, or mail server. Web3Forms has a free tier that is enough for a small clinic contact form.

## Assumptions

- All clinic details are fictional, including the name, address, phone number, hours, and services.
- The site has two pages only: `/` and `/contact`. Any other path shows the custom 404 page.
- There is no login, admin area, CMS, blog, or captcha.
- The Web3Forms access key is safe to use in browser code, which is how Web3Forms is designed to work.
- A successful send means the HTTP response is OK and the JSON body has `success: true`.

## How to test errors

**Validation errors**

1. Open `/contact`.
2. Submit the empty form. Each field should show an error, and focus should move to Name.
3. Leave Email, type `not-an-email`, then click another field. The email error should appear.
4. Correct the field. The error should clear.

**Send failure**

1. Leave `VITE_WEB3FORMS_ACCESS_KEY` empty, or set it to a fake key, then restart the dev server.
2. Submit a valid form.
3. The page should keep the typed values and show a failure message with the clinic phone number.

**Network failure**

1. Use a valid access key.
2. Turn on offline mode in the browser, or disconnect the network.
3. Submit a valid form. The same failure message should appear, and the typed values should stay.

**Missing page**

1. Open `/does-not-exist`.
2. The custom 404 page should appear, with a link back home.

**Error boundary**

The error boundary shows a friendly fallback if a page crashes, instead of a blank screen. Normal use of the site should not trigger it.



# Git Workflow (applies to every phase)

## Instructions for the code builder

Reviewers will read the commit history closely. Follow these rules throughout the project.

- Public GitHub repository (if private, I will share access with the reviewers).
- Make small, meaningful commits **as you go**. One commit per logical change, never the whole project at once.
- Before each commit, show me the changed files and a suggested message. Wait for my approval.
- Never commit `node_modules/`, `dist/`, `.env` or any secret.
- Never rewrite pushed history, force-push, or fake commit dates.
- After each command, tell me in one line what it did.
- Keep a running list in `docs/git-log.md` of the commands actually run and any problems fixed.

## .gitignore (create before the first commit)

```
node_modules/
dist/
.env
.env.*
!.env.example
*.log
.DS_Store

```

## First-time setup

```bash
git init
git branch -M main
git status
git add .gitignore
git commit -m "chore: add gitignore"
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main

```

## Commit messages

Use `type: short description`, with `feat`, `fix`, `style`, `refactor`, `docs` or `chore`.

| Phase           | Branch                 | Example commits                                                                                                     |
| --------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| 1 Setup         | `main`                 | `chore: scaffold React and TypeScript app`, `feat: add layout and routing`, `feat: add 404 page and error boundary` |
| 2 Home          | `main`                 | `feat: add hero section`, `feat: add services and about sections`                                                   |
| 3 and 4 Contact | `feature/contact-form` | `feat: add contact form layout`, `feat: add form validation`, `feat: send form through Web3Forms`                   |
| 5 Review        | `main`                 | `fix: <issue found in review>`, `docs: add README`                                                                  |

## Feature branch and pull request

Before Phase 3:

```bash
git checkout main
git pull
git checkout -b feature/contact-form

```

Commit during Phases 3 and 4, then:

```bash
git push -u origin feature/contact-form

```

On GitHub, open a pull request into `main` with this description, edited to match what was built:

> **Contact form**
>
> - Adds the Contact page with validation
> - Sends submissions through Web3Forms
> - Handles loading, success and failure states
> - Tested: invalid input, successful send, offline failure

Merge it on GitHub with **Create a merge commit** (not squash, so the small commits stay visible). Then:

```bash
git checkout main
git pull
git log --oneline --graph --all

```

## README section: "Git workflow"

In Phase 5, add this section using **only commands that were really run**, in roughly the real order. Check `docs/git-log.md`, `git log` and `git reflog`.

| Order | Command    | What it was used for |
| ----- | ---------- | -------------------- |
| 1     | `git init` | Start the repository |
| ...   | ...        | ...                  |

Then add **Problems and fixes**: what happened, how it was fixed and which command was used. If there were no problems, say so. Do not invent any.

## Common fixes (use only if needed)

- **Wrong message, not pushed:** `git commit --amend -m "new message"`
- **Wrong file staged:** `git restore --staged <file>`
- **Undo last commit, not pushed:** `git reset --soft HEAD~1`
- **Undo a pushed commit:** `git revert <commit>`
- **Push rejected:** `git pull --rebase`, then `git push`
- **Merge conflict:** edit the marked files, `git add <file>`, then `git commit` (during a rebase, `git rebase --continue`)
- **Secret committed:** tell me immediately. The key must be replaced, because deleting the file does not remove it from history.

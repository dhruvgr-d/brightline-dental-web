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

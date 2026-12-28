# Phase 4: Email Submission with Web3Forms

Read the existing code first. Connect the validated form to Web3Forms, following its current official documentation.

## Request

- `POST https://api.web3forms.com/submit`, sent **directly from the browser**
- Headers: `Content-Type: application/json`, `Accept: application/json`
- Body: `access_key`, `subject`, `name`, `email`, `phone`, `message`
- Put the request in its own file in `utils/`, separate from the UI

## Configuration

- Read the key from `VITE_WEB3FORMS_ACCESS_KEY`
- Add `.env.example` with an empty value, and add `.env` to `.gitignore`

## States

Model them as one typed value: `idle | submitting | success | error`.

- **Submitting:** spinner, "Sending..." label, button disabled so it cannot be sent twice
- **Success:** only when the HTTP response is OK and `success` is `true`. Show a confirmation and reset the form
- **Error:** show a friendly message with the clinic's phone number, and keep everything the user typed. Allow retrying

## Failures to handle

No network, server error, response that is not JSON, timeout after 10 seconds (use `AbortController`) and missing access key. Nothing may be left unhandled, and users must not see technical details. Announce success and error messages to screen readers.

## Done when

- [ ] A real submission arrives in my email
- [ ] Going offline shows the error and keeps the input
- [ ] A wrong access key shows the error
- [ ] Double-clicking sends only one request

Finally, give me step-by-step instructions to test success and failure.
# Phase 3: Contact Page and Validation

Read the existing code first and follow the standards from Phase 1. Use the attached Contact screenshots as the design reference. **Do not send any data yet.**

## Layout

- Contact form with the clinic's address, phone number and opening hours beside it
- Stacked on mobile, two columns on desktop
- Clinic details come from `data/clinic.ts`

## Fields and rules (trim spaces before checking)

| Field   | Rule                                                                       | Example error                              |
| ------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| Name    | Required                                                                   | Please enter your name.                    |
| Email   | Required, valid format                                                     | Please enter a valid email address.        |
| Phone   | Required; 10–15 digits; may include a leading +, spaces, hyphens, brackets | Please enter a valid phone number.         |
| Message | Required, at least 10 characters                                           | Your message needs at least 10 characters. |

## Behaviour

- Show each error next to its field when the user leaves it, and on submit
- Clear the error as soon as the value becomes valid
- On an invalid submit, focus the first invalid field
- Keep typed values at all times

## Structure

- `utils/`: pure validation functions
- `hooks/`: a custom hook for form values, errors and submit handling
- `components/`: a reusable `FormField` for input and textarea
- `types/`: form value and error types

## Accessibility

Each field needs a visible label, the right `type` and `autocomplete`, `aria-invalid`, and `aria-describedby` linked to its error. Use `noValidate` so our messages replace the browser's.

## Done when

- [ ] Empty submit shows four errors and focuses Name
- [ ] `abc@`, `12345` and a 5-character message are rejected
- [ ] Valid input passes with no errors
- [ ] The form works with the keyboard only

Finally, explain how the data flows from input to validation to error message.
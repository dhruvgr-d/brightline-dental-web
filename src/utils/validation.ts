export type ContactField = 'name' | 'email' | 'phone' | 'message'

export type ContactValues = {
  name: string
  email: string
  phone: string
  message: string
}

export type ContactErrors = Record<ContactField, string>

export const contactFields: readonly ContactField[] = ['name', 'email', 'phone', 'message']

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[+()\-\s\d]+$/

export function validateName(value: string): string {
  if (value.trim() === '') {
    return 'Enter your name.'
  }

  return ''
}

export function validateEmail(value: string): string {
  const email = value.trim()

  if (email === '') {
    return 'Enter your email address.'
  }

  if (!emailPattern.test(email)) {
    return 'Enter a valid email address.'
  }

  return ''
}

export function validatePhone(value: string): string {
  const phone = value.trim()

  if (phone === '') {
    return 'Enter your phone number.'
  }

  if (!phonePattern.test(phone)) {
    return 'Use only digits, spaces, +, hyphens, and brackets.'
  }

  const digits = phone.replace(/\D/g, '')

  if (digits.length < 10 || digits.length > 15) {
    return 'Enter a phone number with 10 to 15 digits.'
  }

  return ''
}

export function validateMessage(value: string): string {
  const message = value.trim()

  if (message === '') {
    return 'Enter a message.'
  }

  if (message.length < 10) {
    return 'Enter a message of at least 10 characters.'
  }

  return ''
}

export function validateField(field: ContactField, value: string): string {
  if (field === 'name') {
    return validateName(value)
  }

  if (field === 'email') {
    return validateEmail(value)
  }

  if (field === 'phone') {
    return validatePhone(value)
  }

  return validateMessage(value)
}

export function validateContactForm(values: ContactValues): ContactErrors {
  return {
    name: validateName(values.name),
    email: validateEmail(values.email),
    phone: validatePhone(values.phone),
    message: validateMessage(values.message),
  }
}

export function firstInvalidField(errors: ContactErrors): ContactField | null {
  for (const field of contactFields) {
    if (errors[field] !== '') {
      return field
    }
  }

  return null
}

export function emptyContactErrors(): ContactErrors {
  return {
    name: '',
    email: '',
    phone: '',
    message: '',
  }
}

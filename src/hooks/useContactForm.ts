import { useRef, useState, type FormEvent } from 'react'
import {
  emptyContactErrors,
  firstInvalidField,
  validateContactForm,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '../utils/validation.ts'

const emptyValues: ContactValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement

export function useContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues)
  const [errors, setErrors] = useState<ContactErrors>(emptyContactErrors)
  const [readyMessage, setReadyMessage] = useState('')
  const fieldRefs = useRef<Record<ContactField, FieldElement | null>>({
    name: null,
    email: null,
    phone: null,
    message: null,
  })

  function setFieldRef(field: ContactField) {
    return (node: FieldElement | null) => {
      fieldRefs.current[field] = node
    }
  }

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setReadyMessage('')

    if (errors[field] !== '') {
      const nextError = validateField(field, value)
      setErrors((current) => ({ ...current, [field]: nextError }))
    }
  }

  function blurField(field: ContactField) {
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, values[field]),
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    const invalidField = firstInvalidField(nextErrors)

    if (invalidField) {
      setReadyMessage('')
      fieldRefs.current[invalidField]?.focus()
      return
    }

    setReadyMessage('Your details look complete. Sending is not connected yet.')
  }

  return {
    values,
    errors,
    readyMessage,
    setFieldRef,
    updateField,
    blurField,
    handleSubmit,
  }
}

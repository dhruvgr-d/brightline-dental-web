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
import { submitContactForm } from '../utils/web3forms.ts'

const emptyValues: ContactValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement

type SubmitState = 'idle' | 'success' | 'error'

export function useContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyValues)
  const [errors, setErrors] = useState<ContactErrors>(emptyContactErrors)
  const [submitState, setSubmitState] = useState<SubmitState>('idle')
  const [isSending, setIsSending] = useState(false)
  const sendingRef = useRef(false)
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
    setSubmitState('idle')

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
    void sendForm()
  }

  async function sendForm() {
    if (sendingRef.current) {
      return
    }

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    const invalidField = firstInvalidField(nextErrors)

    if (invalidField) {
      setSubmitState('idle')
      fieldRefs.current[invalidField]?.focus()
      return
    }

    sendingRef.current = true
    setIsSending(true)
    setSubmitState('idle')

    try {
      const result = await submitContactForm(values)

      if (result.ok) {
        setValues(emptyValues)
        setErrors(emptyContactErrors)
        setSubmitState('success')
        return
      }

      setSubmitState('error')
    } catch {
      setSubmitState('error')
    } finally {
      sendingRef.current = false
      setIsSending(false)
    }
  }

  return {
    values,
    errors,
    submitState,
    isSending,
    setFieldRef,
    updateField,
    blurField,
    handleSubmit,
  }
}

import { clinic } from '../data/clinic.ts'
import type { ContactValues } from './validation.ts'

const submitUrl = 'https://api.web3forms.com/submit'
const timeoutMs = 15000

type SubmitResult = {
  ok: boolean
}

export async function submitContactForm(values: ContactValues): Promise<SubmitResult> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

  if (typeof accessKey !== 'string' || accessKey.trim() === '') {
    return { ok: false }
  }

  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => {
    controller.abort()
  }, timeoutMs)

  try {
    const response = await fetch(submitUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
        subject: `New message from the ${clinic.name} website`,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      return { ok: false }
    }

    const data: unknown = await response.json()

    if (isSuccessResponse(data)) {
      return { ok: true }
    }

    return { ok: false }
  } catch {
    return { ok: false }
  } finally {
    window.clearTimeout(timeoutId)
  }
}

function isSuccessResponse(data: unknown): boolean {
  if (typeof data !== 'object' || data === null) {
    return false
  }

  return 'success' in data && data.success === true
}

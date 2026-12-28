import { clinic } from '../data/clinic.ts'
import { ClinicInfo } from '../components/ClinicInfo.tsx'
import { Container } from '../components/Container.tsx'
import { FormField } from '../components/FormField.tsx'
import { useContactForm } from '../hooks/useContactForm.ts'
import { usePageTitle } from '../hooks/usePageTitle.ts'

export function ContactPage() {
  usePageTitle(`Contact Us · ${clinic.name}`)
  const form = useContactForm()

  return (
    <>
      <section className="bg-mist py-14 sm:py-16">
        <Container>
          <h1 className="text-4xl leading-tight sm:text-5xl">{clinic.contact.heading}</h1>
          <div className="mt-3 h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{clinic.contact.intro}</p>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
          <form
            className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
            noValidate
            onSubmit={form.handleSubmit}
          >
            <h2 className="text-2xl">{clinic.contact.formHeading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{clinic.contact.formIntro}</p>

            <div className="mt-6 flex flex-col gap-4">
              <FormField
                id="name"
                label="Name"
                value={form.values.name}
                error={form.errors.name}
                placeholder="Enter your full name"
                autoComplete="name"
                inputRef={form.setFieldRef('name')}
                onChange={(value) => form.updateField('name', value)}
                onBlur={() => form.blurField('name')}
              />
              <FormField
                id="email"
                label="Email"
                value={form.values.email}
                error={form.errors.email}
                placeholder="Enter your email address"
                autoComplete="email"
                inputRef={form.setFieldRef('email')}
                onChange={(value) => form.updateField('email', value)}
                onBlur={() => form.blurField('email')}
              />
              <FormField
                id="phone"
                label="Phone Number"
                value={form.values.phone}
                error={form.errors.phone}
                placeholder="Enter your phone number"
                autoComplete="tel"
                inputRef={form.setFieldRef('phone')}
                onChange={(value) => form.updateField('phone', value)}
                onBlur={() => form.blurField('phone')}
              />
              <FormField
                id="message"
                label="Message"
                value={form.values.message}
                error={form.errors.message}
                placeholder="Type your message here..."
                autoComplete="off"
                multiline
                inputRef={form.setFieldRef('message')}
                onChange={(value) => form.updateField('message', value)}
                onBlur={() => form.blurField('message')}
              />
            </div>

            <button
              type="submit"
              disabled={form.isSending}
              aria-busy={form.isSending}
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {form.isSending ? (
                <>
                  <span
                    className="mr-2 size-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                    aria-hidden="true"
                  />
                  Sending...
                </>
              ) : (
                'Send Message'
              )}
            </button>

            {form.submitState === 'success' ? (
              <p className="mt-4 text-sm text-navy" role="status">
                Thank you. Your message has been sent.
              </p>
            ) : null}

            {form.submitState === 'error' ? (
              <p className="mt-4 text-sm text-red-700" role="alert">
                We could not send your message. Please call us on{' '}
                <a href={clinic.phoneHref} className="font-semibold underline">
                  {clinic.phoneDisplay}
                </a>
                .
              </p>
            ) : null}
          </form>

          <ClinicInfo />
        </Container>
      </section>
    </>
  )
}

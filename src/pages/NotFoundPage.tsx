import { clinic } from '../data/clinic.ts'
import { PrimaryLink } from '../components/PrimaryLink.tsx'
import { usePageTitle } from '../hooks/usePageTitle.ts'
import { Container } from '../components/Container.tsx'

export function NotFoundPage() {
  usePageTitle(`Page not found · ${clinic.name}`)

  return (
    <section className="flex-1 py-20 sm:py-28">
      <Container>
        <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">404</p>
        <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">We can&apos;t find that page</h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
          The address may be mistyped, or the page may have moved.
        </p>
        <div className="mt-8">
          <PrimaryLink to="/">Back to home</PrimaryLink>
        </div>
      </Container>
    </section>
  )
}

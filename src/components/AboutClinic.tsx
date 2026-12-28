import { clinic } from '../data/clinic.ts'
import { Container } from './Container.tsx'
import { Logo } from './Logo.tsx'

export function AboutClinic() {
  return (
    <section className="bg-white py-16">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl bg-foam px-6 py-12 text-center">
          <Logo />
          <p className="mt-5 max-w-xs text-base text-muted">{clinic.tagline}</p>
        </div>
        <div>
          <h2 className="text-3xl">{clinic.about.heading}</h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-primary" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-muted">{clinic.about.body}</p>
          <ul className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {clinic.about.points.map((point) => (
              <li key={point.label} className="flex items-center gap-2 text-sm font-medium text-navy">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                {point.label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

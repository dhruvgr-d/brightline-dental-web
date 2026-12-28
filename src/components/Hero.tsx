import { Link } from 'react-router-dom'
import { clinic } from '../data/clinic.ts'
import { Container } from './Container.tsx'
import { Logo } from './Logo.tsx'

export function Hero() {
  return (
    <section className="bg-mist">
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="text-4xl leading-tight sm:text-5xl">
            <span className="block">{clinic.hero.headlineLead}</span>
            <span className="block text-primary">{clinic.hero.headlineAccent}</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            {clinic.hero.supporting}
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            {clinic.hero.ctaLabel}
          </Link>
          <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {clinic.hero.badges.map((badge) => (
              <li key={badge.label} className="flex items-center gap-2 text-sm font-medium text-navy">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                {badge.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden min-h-72 flex-col justify-center rounded-3xl bg-white p-10 shadow-sm lg:flex">
          <Logo />
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-muted">{clinic.tagline}</p>
          <p className="mt-4 text-sm font-medium text-navy">{clinic.address}</p>
          <ul className="mt-4 text-sm leading-relaxed text-muted">
            {clinic.hours.map((row) => (
              <li key={row.days}>
                {row.days}: {row.time}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}

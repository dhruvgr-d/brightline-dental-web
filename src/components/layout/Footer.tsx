import { NavLink } from 'react-router-dom'
import { clinic } from '../../data/clinic.ts'
import { Container } from '../Container.tsx'
import { Logo } from '../Logo.tsx'

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <Container className="flex flex-col gap-8 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <NavLink to="/" end className="inline-flex rounded-lg" aria-label={clinic.name}>
          <Logo inverse />
        </NavLink>

        <div className="hidden h-12 w-px bg-white/25 lg:block" aria-hidden="true" />

        <address className="flex items-start gap-3 not-italic">
          <PinIcon />
          <p className="text-sm leading-relaxed">{clinic.address}</p>
        </address>

        <div className="hidden h-12 w-px bg-white/25 lg:block" aria-hidden="true" />

        <a href={clinic.phoneHref} className="inline-flex items-center gap-3 text-sm font-medium">
          <PhoneIcon />
          {clinic.phoneDisplay}
        </a>

        <div className="hidden h-12 w-px bg-white/25 lg:block" aria-hidden="true" />

        <div className="flex items-start gap-3">
          <ClockIcon />
          <ul className="text-sm leading-relaxed">
            {clinic.hours.map((row) => (
              <li key={row.days}>
                {row.days}: {row.time}
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden h-12 w-px bg-white/25 lg:block" aria-hidden="true" />

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {clinic.links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className="inline-flex min-h-11 items-center text-sm font-medium hover:text-foam lg:min-h-0"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" aria-hidden="true" fill="none">
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true" fill="none">
      <path
        d="M7.5 4.5h2.2l1.1 3.2-1.6 1.1a12 12 0 0 0 5.9 5.9l1.1-1.6 3.2 1.1v2.2c0 .8-.7 1.5-1.5 1.5C10.4 18 6 13.6 6 6c0-.8.7-1.5 1.5-1.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0" aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 8v4.2l2.6 1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

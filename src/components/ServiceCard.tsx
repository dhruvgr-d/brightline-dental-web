import type { ServiceIcon } from '../types/clinic.ts'

type ServiceCardProps = {
  name: string
  description: string
  icon: ServiceIcon
}

export function ServiceCard({ name, description, icon }: ServiceCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-sm">
      <div className="flex size-12 items-center justify-center rounded-xl bg-foam text-primary">
        <ServiceGlyph icon={icon} />
      </div>
      <h3 className="mt-4 text-lg">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  )
}

function ServiceGlyph({ icon }: { icon: ServiceIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none">
      <path
        d="M12 3.5c-2.3 0-4.2 1.4-4.8 3.5-.4 1.3-.3 2.6.4 3.7.4.7.6 1.5.7 2.4.2 1.3.5 2.8 1.5 3.3.6.3 1.3-.2 1.5-1 .2-.8.5-1.5 1-1.5s.8.7 1 1.5c.2.8.9 1.3 1.5 1 1-.5 1.3-2 1.5-3.3.1-.9.3-1.7.7-2.4.7-1.1.8-2.4.4-3.7C16.2 4.9 14.3 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {icon === 'cleaning' || icon === 'whitening' ? (
        <path
          d="M18.5 4.5v3M17 6h3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : null}
      {icon === 'filling' ? (
        <path d="M10 9.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      ) : null}
      {icon === 'child' ? (
        <circle cx="18" cy="17.5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
      ) : null}
    </svg>
  )
}

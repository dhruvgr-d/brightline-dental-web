import { clinic } from '../data/clinic.ts'

type LogoProps = {
  inverse?: boolean
}

export function Logo({ inverse = false }: LogoProps) {
  const markColor = inverse ? 'text-white' : 'text-primary'
  const leadColor = inverse ? 'text-white' : 'text-navy'
  const trailColor = inverse ? 'text-foam' : 'text-primary'

  return (
    <span className="inline-flex items-center gap-2">
      <svg
        viewBox="0 0 48 48"
        className={`size-9 shrink-0 ${markColor}`}
        aria-hidden="true"
        fill="none"
      >
        <path
          d="M24 7c-4.4 0-8 2.6-9.2 6.4-.8 2.4-.6 4.8.6 6.8.8 1.4 1.2 3 1.4 4.8.3 2.4.8 5.2 2.6 6.2 1.2.6 2.4-.4 2.8-2 .4-1.6.9-3 1.8-3s1.4 1.4 1.8 3c.4 1.6 1.6 2.6 2.8 2 1.8-1 2.3-3.8 2.6-6.2.2-1.8.6-3.4 1.4-4.8 1.2-2 .4-4.4.6-6.8C32 9.6 28.4 7 24 7Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`text-base font-bold tracking-tight ${leadColor}`}>
          {clinic.wordmarkLead}
        </span>
        <span className={`mt-0.5 text-sm font-semibold ${trailColor}`}>
          {clinic.wordmarkTrail}
        </span>
      </span>
    </span>
  )
}

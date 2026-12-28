export type OpeningHours = {
  days: string
  time: string
}

export type SiteLink = {
  label: string
  to: '/' | '/contact'
}

export type ServiceIcon =
  | 'checkup'
  | 'cleaning'
  | 'whitening'
  | 'filling'
  | 'child'

export type Service = {
  name: string
  description: string
  icon: ServiceIcon
}

export type HeroBadge = {
  label: string
}

export type AboutPoint = {
  label: string
}

export type Clinic = {
  name: string
  wordmarkLead: string
  wordmarkTrail: string
  tagline: string
  address: string
  phoneDisplay: string
  phoneHref: `tel:${string}`
  hours: readonly OpeningHours[]
  hero: {
    headlineLead: string
    headlineAccent: string
    supporting: string
    ctaLabel: string
    badges: readonly HeroBadge[]
  }
  servicesHeading: string
  servicesIntro: string
  services: readonly Service[]
  about: {
    heading: string
    body: string
    points: readonly AboutPoint[]
  }
  contact: {
    heading: string
    intro: string
    formHeading: string
    formIntro: string
    infoHeading: string
  }
  links: readonly SiteLink[]
}

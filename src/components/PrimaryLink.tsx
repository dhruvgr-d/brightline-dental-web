import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const className =
  'inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark'

type PrimaryLinkProps = {
  to: string
  children: ReactNode
}

export function PrimaryLink({ to, children }: PrimaryLinkProps) {
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}

type PrimaryAnchorProps = {
  href: string
  children: ReactNode
}

export function PrimaryAnchor({ href, children }: PrimaryAnchorProps) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

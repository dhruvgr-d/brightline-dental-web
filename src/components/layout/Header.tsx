import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { clinic } from '../../data/clinic.ts'
import { Container } from '../Container.tsx'
import { Logo } from '../Logo.tsx'

function linkClass(isActive: boolean, mobile: boolean): string {
  if (mobile) {
    return isActive
      ? 'flex min-h-11 items-center rounded-lg bg-foam px-3 text-base font-semibold text-primary'
      : 'flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-navy hover:bg-mist'
  }

  return isActive
    ? 'inline-flex items-center border-b-2 border-primary pb-1 text-sm font-semibold text-primary'
    : 'inline-flex items-center border-b-2 border-transparent pb-1 text-sm font-medium text-navy hover:text-primary'
}

export function Header() {
  const { pathname } = useLocation()
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const menuOpen = menuPath === pathname

  function closeMenu() {
    setMenuPath(null)
  }

  function toggleMenu() {
    setMenuPath(menuOpen ? null : pathname)
  }

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuPath(null)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')

    function closeOnDesktop() {
      if (desktop.matches) {
        setMenuPath(null)
      }
    }

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-[4.5rem] items-center justify-between gap-3">
        <NavLink to="/" end className="rounded-lg" aria-label={clinic.name}>
          <Logo />
        </NavLink>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {clinic.links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => linkClass(isActive, false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-navy hover:bg-foam md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <MenuIcon open={menuOpen} />
        </button>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={menuOpen ? 'border-t border-line md:hidden' : 'hidden'}
      >
        <Container className="py-2">
          <ul>
            {clinic.links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => linkClass(isActive, true)}
                  onClick={closeMenu}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </header>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

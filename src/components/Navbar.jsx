import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { pages, siteName } from '../data/navigation.js'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  function handleEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white shadow-sm" onKeyDown={handleEscape}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-8 xl:flex-nowrap">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-14 items-center gap-2.5 rounded-lg font-semibold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy xl:min-h-20"
        >
          <span aria-hidden="true" className="relative grid size-8 place-items-center rounded-lg bg-brand-navy">
            <span className="absolute h-4 w-1 rounded-full bg-brand-teal" />
            <span className="absolute h-1 w-4 rounded-full bg-brand-teal" />
          </span>
          {siteName}
        </Link>
        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-controls="navigasi-utama"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-11 place-content-center gap-1 rounded-lg border border-slate-200 text-brand-navy hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy xl:hidden"
        >
          <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
          <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
          <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-current" />
        </button>
        <nav
          id="navigasi-utama"
          aria-label="Navigasi utama"
          className={`${menuOpen ? 'block' : 'hidden'} w-full border-t border-slate-200 py-2 xl:block xl:w-auto xl:border-0 xl:py-0`}
        >
          <ul className="flex flex-col gap-1 xl:flex-row">
            {pages.map(({ path, label, title }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-brand-navy hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy aria-[current=page]:bg-teal-50 aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-4"
                >
                  {label ?? title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

import { useEffect, useRef } from 'react'
import { Link, matchPath, Outlet, useLocation } from 'react-router-dom'
import { exposurePath, notFoundTitle, pages, siteName } from '../data/navigation.js'
import Disclaimer from './Disclaimer.jsx'
import Navbar from './Navbar.jsx'

export default function Layout() {
  const { hash, key, pathname } = useLocation()
  const page = pages.find(({ path }) => matchPath(path, pathname))
  const main = useRef(null)
  const previousLocationKey = useRef(key)

  useEffect(() => {
    document.title = page?.path === '/' ? siteName : `${page?.title ?? notFoundTitle} | ${siteName}`

    const section = hash && document.getElementById(hash.slice(1))
    if (section) {
      section.focus({ preventScroll: true })
      section.scrollIntoView()
    } else if (previousLocationKey.current !== key) {
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
    previousLocationKey.current = key
  }, [hash, key, page])

  return (
    <div className="flex min-h-dvh flex-col bg-white pb-[calc(6rem+env(safe-area-inset-bottom))] font-sans text-brand-navy sm:pb-0">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-40 focus:flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-white focus:px-4 focus:outline-2 focus:outline-offset-2 focus:outline-brand-navy"
      >
        Lewati ke konten utama
      </a>
      <Navbar key={pathname} />
      <main
        id="konten-utama"
        ref={main}
        tabIndex={-1}
        className={`mx-auto w-full max-w-7xl flex-1 scroll-mt-16 px-4 py-12 focus:outline-none sm:px-8 sm:py-20 xl:scroll-mt-20 ${pathname === '/' ? '' : 'lg:max-w-none'}`}
      >
        <Outlet />
        {page?.showDisclaimer && (
          <aside
            aria-label="Disclaimer"
            className="mt-8 max-w-3xl rounded-lg border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed sm:p-5"
          >
            <Disclaimer />
          </aside>
        )}
      </main>
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 sm:pr-68">
          <div className="max-w-2xl text-sm leading-relaxed text-slate-700">
            <Disclaimer />
          </div>
        </div>
      </footer>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:right-0 sm:px-6">
        <Link
          to={exposurePath}
          className="pointer-events-auto flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-brand-navy px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
        >
          <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-teal text-xs font-bold text-slate-950">!</span>
          Saya Mengalami Pajanan
        </Link>
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'

const links = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Services',     href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Packages',     href: '#packages' },
  { label: 'Why Us',       href: '#why-us' },
  { label: 'Contact',      href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const [currentHash, setCurrentHash] = useState(window.location.hash)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const hash = window.location.hash
      if (!['#/privacy', '#/terms'].includes(hash)) {
        let current = '#home'
        document.querySelectorAll('section[id]').forEach(sec => {
          if (window.scrollY >= sec.offsetTop - 130) current = `#${sec.id}`
        })
        setActive(current)
      }
    }
    const onHashChange = () => {
      setCurrentHash(window.location.hash)
      if (['#/privacy', '#/terms'].includes(window.location.hash)) setActive('')
    }
    window.addEventListener('scroll', onScroll)
    window.addEventListener('hashchange', onHashChange)
    onHashChange()
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const handleLink = (href) => {
    setMenuOpen(false)
    setActive(href)
  }

  const isLegalPage = ['#/privacy', '#/terms'].includes(currentHash)
  const solidNav = scrolled || isLegalPage

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ease-in-out
          ${solidNav ? 'py-2.5 px-4 lg:px-6' : 'py-4 px-0 lg:px-6'}`}
      >
        {/* Dark gradient for hero readability (fades out on scroll) */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ease-in-out
            ${solidNav ? 'opacity-0' : 'bg-gradient-to-b from-black/60 via-black/20 to-transparent opacity-100'}`}
        />

        {/* Floating glass pill container */}
        <div className="relative max-w-6xl mx-auto w-full h-14">
          
          {/* Glass background layer that fades in smoothly */}
          <div
            className={`absolute inset-0 transition-all duration-500 ease-in-out pointer-events-none
              ${solidNav ? 'opacity-100 rounded-2xl' : 'opacity-0 rounded-none'}`}
            style={{
              background: 'linear-gradient(135deg, rgba(15, 19, 107, 0.45) 0%, rgba(29, 35, 184, 0.35) 50%, rgba(11, 14, 42, 0.5) 100%)',
              backdropFilter: 'blur(24px) saturate(180%)',
              WebkitBackdropFilter: 'blur(24px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(255, 255, 255, 0.05)',
            }}
          />

          <div className="relative flex items-center justify-between px-5 h-full">

            {/* LOGO */}
            <a href="#" onClick={() => handleLink('#home')} className="flex items-center gap-2.5 group flex-shrink-0">
              <img
                src="/logo.png"
                alt="Jetlyn Travels"
                className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div className="flex flex-col leading-none">
                <span className="font-outfit font-extrabold text-[1.02rem] tracking-wide text-white drop-shadow-sm">
                  JETLYN <span className="text-accent">TRAVELS</span>
                </span>
                <span className="text-[8px] font-semibold tracking-[0.2em] text-white/55 uppercase drop-shadow-sm">
                  Fly Beyond Borders ✈
                </span>
              </div>
            </a>

            {/* NAV LINKS (center) */}
            <nav className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
              {links.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => handleLink(l.href)}
                  className={`relative font-outfit font-semibold text-[0.85rem] px-3.5 py-1.5 whitespace-nowrap transition-all duration-200
                    ${active === l.href ? 'text-accent' : 'text-white/80 hover:text-white'}`}
                >
                  {l.label}
                  {/* Gold underline on active + scrolled */}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-accent rounded-full transition-all duration-300
                      ${active === l.href && solidNav ? 'w-full opacity-100' : 'w-0 opacity-0'}`}
                  />
                </a>
              ))}
            </nav>

            {/* RIGHT: Book Now + Hamburger */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <a
                href="#contact"
                className="hidden lg:inline-flex items-center gap-2 font-outfit font-bold text-[0.82rem] px-5 py-2
                  rounded-full bg-accent text-primary-dark shadow-[0_0_16px_rgba(252,210,0,0.4)]
                  transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_26px_rgba(252,210,0,0.65)] hover:-translate-y-0.5"
              >
                <i className="fa-solid fa-paper-plane text-xs"></i>
                Book Now
              </a>

              <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full
                  bg-white/15 backdrop-blur-sm border border-white/25 gap-[5px]
                  transition-all duration-300 hover:bg-white/25 shadow-sm"
              >
                <span className={`block w-[18px] h-[2px] bg-white rounded-full transition-all duration-300
                  ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
                <span className={`block w-[18px] h-[2px] bg-white rounded-full transition-all duration-300
                  ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
                <span className={`block w-[18px] h-[2px] bg-white rounded-full transition-all duration-300
                  ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div className={`fixed inset-0 z-[1001] lg:hidden transition-all duration-400
        ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-primary-dark/70 backdrop-blur-sm transition-opacity duration-400
            ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className={`absolute top-0 right-0 h-full w-72
          bg-gradient-to-b from-[#0d1170]/97 to-[#0B0E2A]/99 backdrop-blur-2xl
          border-l border-white/10 shadow-2xl flex flex-col pt-6 px-6 gap-1.5
          transition-transform duration-400 ease-out
          ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Jetlyn Travels" className="h-9 w-auto object-contain" />
              <span className="font-outfit font-extrabold text-[0.9rem] text-white">
                JETLYN <span className="text-accent">TRAVELS</span>
              </span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all"
              aria-label="Close menu"
            >
              <i className="fa-solid fa-xmark text-sm"></i>
            </button>
          </div>

          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => handleLink(l.href)}
              style={{ transitionDelay: menuOpen ? `${i * 35}ms` : '0ms' }}
              className={`font-outfit font-semibold text-[0.95rem] px-4 py-2.5 rounded-xl transition-all duration-300
                ${active === l.href
                  ? 'text-accent bg-white/10 border border-white/15'
                  : 'text-white/80 hover:text-white hover:bg-white/8'}
                ${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}
            >
              {l.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 font-outfit font-bold text-sm px-6 py-3
              rounded-full bg-accent text-primary-dark shadow-[0_0_16px_rgba(252,210,0,0.35)]
              transition-all duration-300 hover:bg-accent-hover"
          >
            <i className="fa-solid fa-paper-plane text-xs"></i>
            Book Now
          </a>

          <p className="mt-auto pb-6 text-center text-[10px] tracking-widest text-white/20 font-semibold uppercase">
            Fly Beyond Borders ✈
          </p>
        </div>
      </div>
    </>
  )
}

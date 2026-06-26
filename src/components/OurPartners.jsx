import { useRef, useEffect } from 'react'

// Local logo imports
import srilankan from '../Assests/img/SriLankan Airlines.jpg'
import emirates from '../Assests/img/Emirates.png'
import fitsair from '../Assests/img/FitsAir.png'
import qatar from '../Assests/img/Qatar Airways.png'
import etihad from '../Assests/img/Etihad Airways.png'
import turkish from '../Assests/img/Turkish Airlines.png'
import malaysia from '../Assests/img/Malaysia Airlines.png'
import qantas from '../Assests/img/Qantas.png'
import aircanada from '../Assests/img/Air Canada.png'
import flydubai from '../Assests/img/flydubai.png'
import singapore from '../Assests/img/Singapore Airlines.png'
import omanair from '../Assests/img/Oman Air.png'
import gulfair from '../Assests/img/Gulf Air.png'
import jazeera from '../Assests/img/Jazeera Airways.png'
import lufthansa from '../Assests/img/Lufthansa.png'
import cathay from '../Assests/img/Cathay Pacific.png'
import airArabia from '../Assests/img/Air Arabia.png'
import indigo from '../Assests/img/IndiGo.png'

const row1 = [
  { name: 'SriLankan Airlines', logo: srilankan },
  { name: 'Emirates', logo: emirates },
  { name: 'FitsAir', logo: fitsair },
  { name: 'Qatar Airways', logo: qatar },
  { name: 'Etihad Airways', logo: etihad },
  { name: 'Turkish Airlines', logo: turkish },
]

const row2 = [
  { name: 'Malaysia Airlines', logo: malaysia },
  { name: 'Qantas', logo: qantas },
  { name: 'Air Canada', logo: aircanada },
  { name: 'flydubai', logo: flydubai },
  { name: 'Singapore Airlines', logo: singapore },
  { name: 'Oman Air', logo: omanair },
]

const row3 = [
  { name: 'Gulf Air', logo: gulfair },
  { name: 'Jazeera Airways', logo: jazeera },
  { name: 'Lufthansa', logo: lufthansa },
  { name: 'Cathay Pacific', logo: cathay },
  { name: 'Air Arabia', logo: airArabia },
  { name: 'IndiGo', logo: indigo },
]

const allRows = [row1, row2, row3]

export default function OurPartners() {
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    el.classList.add('anim-hidden')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    el.classList.add('anim-hidden')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold: 0.05 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="partners" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        {/* Header */}
        <div ref={headerRef} className="text-center mb-14">
          <span className="section-subtitle">Airline Network</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-3">Our Partners</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            We are proud to be associated with the world's leading airlines, ensuring
            you get the best routes, competitive fares, and a seamless flying experience.
          </p>
        </div>

        {/* Logo Table */}
        <div ref={gridRef} className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
          {allRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              className={`grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 ${rowIdx < allRows.length - 1 ? 'border-b border-slate-200' : ''}`}
            >
              {row.map((airline, colIdx) => (
                <div
                  key={airline.name}
                  className={`flex items-center justify-center p-5 sm:p-6 md:p-8
                    ${colIdx < row.length - 1 ? 'border-r border-slate-200' : ''}
                    hover:bg-blue-50/50 transition-colors duration-200 group`}
                >
                  <img
                    src={airline.logo}
                    alt={airline.name}
                    title={airline.name}
                    className="w-[100px] h-[40px] sm:w-[120px] sm:h-[48px] object-contain
                               opacity-80 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-slate-400 text-xs mt-8 flex items-center justify-center gap-2">
          <i className="fa-solid fa-handshake text-accent"></i>
          And many more airline partnerships — contact us for full route availability.
        </p>
      </div>
    </section>
  )
}

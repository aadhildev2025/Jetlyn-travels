import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useRef, useEffect } from 'react'

const services = [
  { icon: 'fa-ticket', title: 'Flight Ticket Booking', desc: 'Real-time, low-fare bookings on all major domestic and international airlines with fast re-issuing and cancellations.', link: '#contact', cta: 'Inquire Now' },
  { icon: 'fa-passport', title: 'Visit Visa Assistance', desc: 'Expert documentation guidance for Tourist and Business visas — Schengen, Gulf, Far East, UK, USA and more.', link: '#contact', cta: 'Inquire Now' },
  { icon: 'fa-suitcase-rolling', title: 'International Tour Packages', desc: 'Fully guided programs including flights, premium hotels, meals, airport transfers, and customized sightseeing.', link: '#packages', cta: 'Explore Packages' },
  { icon: 'fa-calendar-check', title: 'Holiday Planning', desc: 'Customized itineraries designed around your preferences — romantic honeymoons or fun family vacations.', link: '#contact', cta: 'Inquire Now' },
  { icon: 'fa-comments', title: 'Travel Consultation', desc: 'Personalized advice on route planning, airport transits, entry rules, and optimal travel insurance options.', link: '#contact', cta: 'Book Consult' },
  { icon: 'fa-people-group', title: 'Group Tours', desc: 'Curated group tours for corporates, students, and families with dedicated multi-lingual tour guides.', link: '#contact', cta: 'Inquire Now' },
]

function ServiceCard({ service, delay }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.classList.add('anim-hidden')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => el.classList.add('visible'), delay)
        observer.unobserve(el)
      }
    }, { threshold: 0.1 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref}
      className="bg-white border border-slate-100 rounded-2xl p-9 group transition-all duration-300 hover:-translate-y-2.5 hover:shadow-premium relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl"></div>
      <div className="w-14 h-14 rounded-xl bg-primary/5 text-primary flex items-center justify-center text-2xl mb-6 transition-all duration-300 group-hover:bg-accent group-hover:text-primary-dark">
        <i className={`fa-solid ${service.icon}`}></i>
      </div>
      <h3 className="font-outfit font-bold text-xl text-primary-dark mb-3">{service.title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.desc}</p>
      <a href={service.link}
        className="inline-flex items-center gap-1.5 text-primary font-outfit font-bold text-xs uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
        {service.cta} <i className="fa-solid fa-chevron-right text-[10px]"></i>
      </a>
    </div>
  )
}

export default function Services() {
  const headerRef = useScrollAnimation()

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-subtitle">Our Expertise</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Comprehensive Travel Services</h2>
          <p className="text-slate-500">We handle all details of your journey so you can focus on building unforgettable memories.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} delay={i * 100} />)}
        </div>
      </div>
    </section>
  )
}

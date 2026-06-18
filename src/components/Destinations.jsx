import { useRef, useEffect } from 'react'

const destinations = [
  { name: 'Dubai, UAE', region: 'Middle East', teaser: 'Futuristic architecture, luxury desert safaris, and premium shopping.', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' },
  { name: 'Malaysia', region: 'Southeast Asia', teaser: 'Rainforests, beautiful islands, and the iconic Twin Towers.', img: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=600&auto=format&fit=crop' },
  { name: 'Thailand', region: 'Southeast Asia', teaser: 'Golden temples, vibrant street food markets, and pristine islands.', img: 'https://images.unsplash.com/photo-1528181304800-2f09088b2ad8?q=80&w=600&auto=format&fit=crop' },
  { name: 'Singapore', region: 'East Asia', teaser: 'High-tech botanical gardens and spectacular urban skylines.', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=600&auto=format&fit=crop' },
  { name: 'Maldives', region: 'Indian Ocean', teaser: 'Premium overwater villas surrounded by crystal-clear waters.', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop' },
  { name: 'Europe', region: 'Europe', teaser: 'Romantic avenues, alpine peaks, and world heritage landmarks.', img: 'https://images.unsplash.com/photo-1471623380410-a4c2c659d447?q=80&w=600&auto=format&fit=crop' },
]

function DestCard({ dest, delay }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    el.classList.add('anim-hidden')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add('visible'), delay); obs.unobserve(el) }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [delay])

  return (
    <div ref={ref} className="dest-card relative h-[380px] rounded-2xl overflow-hidden cursor-pointer group shadow-md">
      <img src={dest.img} alt={dest.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/30 to-transparent flex items-end p-7">
        <div className="text-white">
          <span className="inline-block bg-accent text-primary-dark text-[10px] font-outfit font-bold uppercase tracking-widest px-2.5 py-1 rounded mb-3">
            {dest.region}
          </span>
          <h3 className="dest-name font-outfit font-bold text-2xl mb-2 transform translate-y-2 transition-transform duration-300">
            {dest.name}
          </h3>
          <p className="dest-teaser text-sm text-white/85 leading-snug">{dest.teaser}</p>
        </div>
      </div>
    </div>
  )
}

export default function Destinations() {
  const headerRef = useRef(null)
  useEffect(() => {
    const el = headerRef.current; if (!el) return
    el.classList.add('anim-hidden')
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.unobserve(el) }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-subtitle">Inspiration</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Popular Destinations</h2>
          <p className="text-slate-500">Explore our highly requested travel hubs, boasting rich cultural experiences and incredible views.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {destinations.map((d, i) => <DestCard key={d.name} dest={d} delay={i * 90} />)}
        </div>
      </div>
    </section>
  )
}

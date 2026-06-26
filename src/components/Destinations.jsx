import { useRef, useEffect } from 'react'

const destinations = [
  { name: 'Sweden', region: 'Scandinavia', teaser: 'Stunning Northern Lights, vibrant Stockholm, and breathtaking fjords await you.', img: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=600&auto=format&fit=crop' },
  { name: 'Japan', region: 'East Asia', teaser: 'Ancient temples, cherry blossoms, and neon-lit cities blend seamlessly.', img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=600&auto=format&fit=crop' },
  { name: 'Australia', region: 'Oceania', teaser: 'Golden beaches, the Great Barrier Reef, and iconic Sydney skyline.', img: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=600&auto=format&fit=crop' },
  { name: 'France', region: 'Europe', teaser: 'The Eiffel Tower, world-class cuisine, and romantic Riviera coastlines.', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop' },
  { name: 'Italy', region: 'Europe', teaser: "Timeless Rome, Venetian canals, and Tuscany's rolling golden hills.", img: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?q=80&w=600&auto=format&fit=crop' },
  { name: 'Dubai, UAE', region: 'Middle East', teaser: 'Futuristic skylines, luxury desert safaris, and world-class shopping.', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop' },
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

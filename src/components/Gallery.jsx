import { useRef, useEffect } from 'react'

const images = [
  { src: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=600&auto=format&fit=crop', label: 'London, UK' },
  { src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop', label: 'Bali, Indonesia' },
  { src: 'https://images.unsplash.com/photo-1549693578-d683be217e58?q=80&w=600&auto=format&fit=crop', label: 'Tokyo, Japan' },
  { src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=600&auto=format&fit=crop', label: 'Amalfi Coast, Italy' },
  { src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop', label: 'Kyoto, Japan' },
  { src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop', label: 'Santorini, Greece' },
]

function GalleryItem({ item, delay }) {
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
    <div ref={ref} className="relative h-60 rounded-2xl overflow-hidden cursor-pointer group">
      <img src={item.src} alt={item.label}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="font-outfit font-bold text-xl text-white translate-y-5 group-hover:translate-y-0 transition-transform duration-300">
          {item.label}
        </span>
      </div>
    </div>
  )
}

export default function Gallery() {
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
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-subtitle">Visual Tour</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Destinations Gallery</h2>
          <p className="text-slate-500">Glimpses of premium landscapes and cities waiting for your footprints.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, i) => <GalleryItem key={img.label} item={img} delay={i * 80} />)}
        </div>
      </div>
    </section>
  )
}

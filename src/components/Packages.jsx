import { useRef, useEffect } from 'react'

export const PACKAGES = [
  {
    id: 1,
    name: 'Dubai Explorer Package',
    badge: 'Top Seller',
    duration: '5 Days / 4 Nights',
    rating: '4.9',
    reviews: 120,
    price: '$699',
    img: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=600&auto=format&fit=crop',
    highlights: ['Desert Safari', 'Burj Khalifa Ticket', 'Luxury Hotel'],
    included: ['Return Flight Ticket assistance', '4 Nights in a 4-Star premium hotel', 'Daily Buffet Breakfast', 'Desert Safari with BBQ Dinner & Shows', 'Burj Khalifa ticket (124th floor)', 'Dubai Marina Cruise', 'Airport Transfers'],
    description: 'Dive into the luxurious oasis of Dubai. Scale the iconic Burj Khalifa, slide down golden dunes, and dine under the stars on a traditional wooden cruise ship. This package blends high-speed adventure with pure relaxation.',
  },
  {
    id: 2,
    name: 'Tropical Maldives Getaway',
    badge: 'Romantic Getaway',
    duration: '4 Days / 3 Nights',
    rating: '5.0',
    reviews: 92,
    price: '$999',
    img: 'https://images.unsplash.com/photo-1596422846543-75c6fc18a50b?q=80&w=600&auto=format&fit=crop',
    highlights: ['Overwater Villa', 'Speedboat Transfer', 'Meals & Drinks'],
    included: ['3 Nights in a Premium Overwater Villa', 'All Meals (Breakfast, Lunch & Dinner)', 'Return Speedboat Transfers', 'Snorkeling gear & instructor', 'All resort taxes & green fees', 'Complimentary welcome drinks'],
    description: 'Escape to paradise. Wake up to panoramic lagoon views, dive from your deck into crystal-clear waters, and enjoy five-star hospitality on the most beautiful island chain in the Indian Ocean.',
  },
  {
    id: 3,
    name: 'Thrill of Thailand',
    badge: 'Adventure',
    duration: '5 Days / 4 Nights',
    rating: '4.8',
    reviews: 84,
    price: '$480',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop',
    highlights: ['Phi Phi Island Cruise', 'Temple Excursions', '4-Star Stay'],
    included: ['2 Nights Bangkok + 2 Nights Phuket (4-Star)', 'Daily Breakfast Buffet', 'Phi Phi Island Cruise with lunch', 'Bangkok City & Temple tours', 'Internal flights (Bangkok to Phuket)', 'Return Airport Transfers'],
    description: 'Experience the contrasts of Thailand. Explore golden-spired temples and bustling markets of Bangkok, then fly south to the emerald waters of Phuket for tropical beach relaxation.',
  },
]

function PackageCard({ pkg, onViewDetails, delay }) {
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
    <div ref={ref}
      className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-premium flex flex-col">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img src={pkg.img} alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.08]" />
        <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-outfit font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border-l-[3px] border-accent">
          {pkg.badge}
        </span>
      </div>

      {/* Details */}
      <div className="p-7 flex flex-col flex-1">
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-2">
          <span className="flex items-center gap-1.5"><i className="fa-regular fa-clock text-primary"></i> {pkg.duration}</span>
          <span className="flex items-center gap-1"><i className="fa-solid fa-star text-accent"></i> {pkg.rating} ({pkg.reviews})</span>
        </div>
        <h3 className="font-outfit font-bold text-xl text-primary-dark mb-2">{pkg.name}</h3>
        <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{pkg.description.slice(0, 110)}...</p>

        <div className="flex flex-wrap gap-2 mb-5 pb-4 border-b border-slate-100">
          {pkg.highlights.map(h => (
            <span key={h} className="bg-slate-50 text-primary-dark text-xs font-semibold px-2.5 py-1 rounded flex items-center gap-1">
              <i className="fa-solid fa-check text-primary text-[9px]"></i> {h}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wide block">From</span>
            <span className="font-outfit font-extrabold text-2xl text-primary leading-none">{pkg.price}</span>
          </div>
          <button onClick={() => onViewDetails(pkg)}
            className="btn-primary-custom text-sm px-5 py-2.5">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Packages({ onViewDetails }) {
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
    <section id="packages" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-subtitle">Exclusives</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Featured Tour Packages</h2>
          <p className="text-slate-500">Carefully crafted journeys designed for premium comfort and unmatched value.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PACKAGES.map((p, i) => (
            <PackageCard key={p.id} pkg={p} onViewDetails={onViewDetails} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

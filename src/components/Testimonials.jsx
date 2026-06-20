import { useState, useEffect, useCallback } from 'react'

const reviews = [
  {
    text: '"Jetlyn Travels handled my family\'s Schengen visit visa flawlessly. Their attention to documentation was incredible, and we got our passports back with visa approvals in just 10 working days! Truly trusted professionals."',
    name: 'Anya Perera',
    meta: 'Travelled to France & Switzerland',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop',
  },
  {
    text: '"Booking flight tickets has never been easier. I got ticket quotes lower than major online portals, and their executive guided me through complex transit requirements for the US. Highly recommended!"',
    name: 'Mohamed Rizan',
    meta: 'Corporate Frequent Flyer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
  },
  {
    text: '"Our honeymoon in the Maldives was spectacular. Everything was pre-arranged — from the speedboat transfer to beachside dining. The Jetlyn Travels crew made sure we were treated like royalty throughout."',
    name: 'Sarah & David',
    meta: 'Honeymoon Package',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
  },
  {
    text: '"I highly recommend Jetlyn Travels for their tour packages. We went on the Dubai Explorer package and everything was perfectly arranged, from the desert safari to the hotel stay. Great value for money!"',
    name: 'Kavindu Silva',
    meta: 'Dubai Explorer Package',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop',
  },
  {
    text: '"The customer service is outstanding. They helped me plan a complicated multi-city trip across Europe and were always available to answer my questions. Their visa guidance was spot on."',
    name: 'Fatima Zahra',
    meta: 'Europe Multi-City Tour',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  const goTo = useCallback((idx) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      setCurrent(idx)
      setAnimating(false)
    }, 300)
  }, [animating])

  const next = useCallback(() => goTo((current + 1) % reviews.length), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + reviews.length) % reviews.length), [current, goTo])

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  const review = reviews[current]

  return (
    <section className="py-24 relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(15,19,107,0.96), rgba(11,14,42,0.96)), url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="section-subtitle text-white/60 before:bg-accent/60">Testimonials</span>
        <h2 className="font-outfit font-bold text-4xl text-white mb-4">What Our Travelers Say</h2>
        <p className="text-white/60 mb-14">Real stories from real travelers who chose Jetlyn Travels to fly beyond borders.</p>

        {/* Slide */}
        <div className={`transition-all duration-300 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
          <div className="text-5xl text-accent/30 font-serif mb-6">&ldquo;</div>
          <p className="text-white/95 text-xl leading-relaxed italic mb-10 max-w-2xl mx-auto">{review.text}</p>
          <div className="flex items-center justify-center gap-4">
            <img src={review.avatar} alt={review.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-accent" />
            <div className="text-left">
              <h4 className="font-outfit font-bold text-white text-lg">{review.name}</h4>
              <span className="text-white/60 text-xs block mb-1">{review.meta}</span>
              <div className="flex gap-0.5 text-accent text-sm">
                {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button onClick={prev}
            className="w-11 h-11 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center transition-all hover:bg-accent hover:text-primary-dark hover:border-accent">
            <i className="fa-solid fa-arrow-left text-sm"></i>
          </button>
          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-accent w-5' : 'bg-white/30 w-2'}`} />
            ))}
          </div>
          <button onClick={next}
            className="w-11 h-11 rounded-full border border-white/20 bg-white/5 text-white flex items-center justify-center transition-all hover:bg-accent hover:text-primary-dark hover:border-accent">
            <i className="fa-solid fa-arrow-right text-sm"></i>
          </button>
        </div>
      </div>
    </section>
  )
}

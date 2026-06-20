import { useState } from 'react'
import { useToast } from '../context/ToastContext'

export default function Hero() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ destination: '', service: '', date: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.destination || !form.service || !form.date) {
      showToast('Please fill out all fields.', 'error')
      return
    }
    const text = `Hi Jetlyn Travels, I am looking for:\n\n*Destination:* ${form.destination}\n*Service:* ${form.service}\n*Travel Date:* ${form.date}\n\nCan you check availability?`
    showToast('Redirecting to WhatsApp...', 'success')
    setTimeout(() => {
      window.open(`https://wa.me/94761525926?text=${encodeURIComponent(text)}`, '_blank')
    }, 800)
    setForm({ destination: '', service: '', date: '' })
  }

  return (
    <section id="home"
      className="relative min-h-screen flex items-center text-white pt-24"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}>
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/85 via-primary-dark/70 to-dark/75 z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex flex-col justify-between gap-12 min-h-[calc(100vh-6rem)] py-10">
        {/* Hero Text */}
        <div className="max-w-2xl mt-8 animate-fadeInUp">
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-accent text-xs font-outfit font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <i className="fa-solid fa-plane-up"></i> Start Your Journey Today
          </span>
          <h1 className="font-outfit font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight mb-5">
            Fly Beyond <span className="text-accent">Borders</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl mb-8 leading-relaxed">
            Worldwide Ticketing, Visit Visas, Tour Packages &amp; Complete Travel Solutions Tailored for You.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#packages" className="btn-accent-custom text-base px-8 py-4">
              <i className="fa-solid fa-suitcase-rolling"></i> Book Your Tour
            </a>
            <a href="#contact" className="btn-outline-custom text-base px-8 py-4">
              <i className="fa-solid fa-phone"></i> Contact Us
            </a>
          </div>
        </div>

        {/* Quick Booking Bar */}
        <div className="mt-auto bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl md:rounded-full px-6 md:px-8 py-5 shadow-premium">
          <form onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            {/* Destination */}
            <div className="flex flex-col">
              <label className="text-accent text-xs font-outfit font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <i className="fa-solid fa-location-dot"></i> Destination
              </label>
              <select value={form.destination}
                onChange={e => setForm(p => ({ ...p, destination: e.target.value }))}
                className="bg-transparent text-white text-sm font-medium outline-none cursor-pointer [&>option]:bg-primary-dark">
                <option value="" disabled>Where to go?</option>
                {['Dubai, UAE', 'Malaysia', 'Thailand', 'Singapore', 'Maldives', 'Europe'].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            {/* Service */}
            <div className="flex flex-col">
              <label className="text-accent text-xs font-outfit font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <i className="fa-solid fa-passport"></i> Service
              </label>
              <select value={form.service}
                onChange={e => setForm(p => ({ ...p, service: e.target.value }))}
                className="bg-transparent text-white text-sm font-medium outline-none cursor-pointer [&>option]:bg-primary-dark">
                <option value="" disabled>Select Service</option>
                {['Flight Ticket Booking', 'Visa Assistance', 'Full Tour Package', 'Travel Consultation'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            {/* Date */}
            <div className="flex flex-col">
              <label className="text-accent text-xs font-outfit font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <i className="fa-solid fa-calendar-days"></i> Travel Date
              </label>
              <input type="date" value={form.date}
                onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                className="bg-transparent text-white text-sm font-medium outline-none [color-scheme:dark]" />
            </div>
            {/* Submit */}
            <button type="submit"
              className="btn-primary-custom justify-center md:justify-between py-3.5 rounded-full text-sm font-semibold">
              <span>Check Availability</span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

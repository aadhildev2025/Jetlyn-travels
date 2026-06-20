import { useState } from 'react'
import { useToast } from '../context/ToastContext'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Popular Destinations', href: '#destinations' },
  { label: 'Tour Packages', href: '#packages' },
  { label: 'Contact Us', href: '#contact' },
]

const serviceLinks = [
  'Flight Booking', 'Visit Visa Assistance', 'Tour Packages',
  'Holiday Planning', 'Travel Consultation', 'Group Excursions',
]

const socials = [
  { icon: 'fa-brands fa-facebook-f', href: 'https://www.facebook.com/people/Jetlyn-Travels/61575482210345/?mibextid=wwXIfr&rdid=wbVmlZUXilxS3GoZ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18DPKKEdf7%2F%3Fmibextid%3DwwXIfr', label: 'Facebook' },
  { icon: 'fa-brands fa-tiktok', href: 'https://www.tiktok.com/@jetlyntravels', label: 'TikTok' },
  { icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/jetlyn_travels0?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==', label: 'Instagram' },
]

export default function Footer() {
  const { showToast } = useToast()
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (!email) { showToast('Please enter a valid email.', 'error'); return }
    showToast('Thank you for subscribing to Jetlyn Travels! ✈️', 'success')
    setEmail('')
  }

  return (
    <footer className="bg-[#0B0E2A] text-white/60 text-sm">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <a href="#" className="flex items-center gap-2.5 mb-5">
            <img src="/logo.png" alt="Jetlyn Travels Logo" className="h-12 w-auto object-contain" />
            <div>
              <span className="font-outfit font-extrabold text-lg text-white leading-tight block">
                JETLYN <span className="text-accent">TRAVELS</span>
              </span>
              <span className="text-[10px] tracking-widest text-white/50">Fly Beyond Borders ✈️</span>
            </div>
          </a>
          <p className="text-sm leading-relaxed mb-5">
            Providing top-tier ticketing solutions, visa guidance, and luxury-yet-affordable holiday tours around the globe.
          </p>
          
          {/* Location details in footer */}
          <div className="flex items-start gap-2.5 text-white/70 mb-5 text-xs">
            <i className="fa-solid fa-map-location-dot mt-0.5 text-accent text-sm flex-shrink-0"></i>
            <span className="leading-relaxed">134/10 Dewala road, Makuluduwa, piliyandala</span>
          </div>

          <div className="flex gap-3">
            {socials.map(s => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-sm transition-all hover:bg-accent hover:text-primary-dark hover:-translate-y-1">
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-outfit font-bold text-white text-lg mb-6 pb-2 border-b border-white/10 relative after:absolute after:bottom-0 after:left-0 after:w-7 after:h-0.5 after:bg-accent">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-3">
            {quickLinks.map(l => (
              <li key={l.href}>
                <a href={l.href}
                  className="hover:text-accent hover:pl-1 transition-all duration-200">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-outfit font-bold text-white text-lg mb-6 pb-2 border-b border-white/10 relative after:absolute after:bottom-0 after:left-0 after:w-7 after:h-0.5 after:bg-accent">
            Our Services
          </h3>
          <ul className="flex flex-col gap-3">
            {serviceLinks.map(s => (
              <li key={s}>
                <a href="#services" className="hover:text-accent hover:pl-1 transition-all duration-200">{s}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-outfit font-bold text-white text-lg mb-6 pb-2 border-b border-white/10 relative after:absolute after:bottom-0 after:left-0 after:w-7 after:h-0.5 after:bg-accent">
            Newsletter
          </h3>
          <p className="text-sm leading-relaxed mb-5">
            Subscribe to receive the latest visa rules and exclusive travel deals directly in your inbox.
          </p>
          <form onSubmit={handleNewsletter}
            className="flex items-center bg-white/5 border border-white/10 rounded-full p-1.5 w-full">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              className="bg-transparent flex-1 min-w-0 px-4 text-sm text-white outline-none placeholder:text-white/30" />
            <button type="submit"
              className="w-10 h-10 rounded-full bg-accent text-primary-dark flex items-center justify-center flex-shrink-0 hover:brightness-110 transition-colors">
              <i className="fa-solid fa-paper-plane text-sm"></i>
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 pb-24 sm:pb-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-xs">
          <p className="leading-relaxed">
            Copyright &copy; 2026 <span className="text-accent font-semibold">Jetlyn Travels</span>. All Rights Reserved.
            <span className="mx-2 hidden sm:inline text-white/20">|</span>
            <span className="block sm:inline mt-1 sm:mt-0">
              Website by <a href="https://www.devloopteach.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent text-white font-semibold transition-colors">Devloop</a>
            </span>
          </p>
          <div className="flex gap-5">
            <a href="#/privacy" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#/terms" className="hover:text-accent transition-colors">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { useEffect } from 'react'
import { useState } from 'react'
import { useToast } from '../context/ToastContext'

export default function PackageModal({ pkg, onClose }) {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', phone: '' })

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) {
      showToast('Please fill out all required fields.', 'error'); return
    }
    const text = `Hi Jetlyn Travels! I want to book a package:\n\n*Package:* ${pkg.name}\n*Duration:* ${pkg.duration}\n*Price:* ${pkg.price}\n*Client Name:* ${form.name}\n*Phone:* ${form.phone}\n\nPlease get back to me with availability. Thanks!`
    window.open(`https://wa.me/94761525926?text=${encodeURIComponent(text)}`, '_blank')
    showToast('Inquiry generated! Redirecting to WhatsApp...', 'success')
    onClose()
  }

  const inputCls = 'w-full px-4 py-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all'

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center px-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-primary-dark/70 backdrop-blur-md" onClick={onClose} />

      {/* Card */}
      <div className="relative glass-card rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-white/40 animate-fadeInUp">
        {/* Close btn */}
        <button onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xl hover:text-primary hover:bg-slate-200 transition-all z-10">
          &times;
        </button>

        {/* Header */}
        <div className="p-8 pb-0">
          <span className="text-xs font-outfit font-bold uppercase tracking-widest text-primary flex items-center gap-2 mb-2">
            <i className="fa-solid fa-suitcase"></i> Package Details
          </span>
          <h3 className="font-outfit font-bold text-3xl text-primary-dark mb-2">{pkg.name}</h3>
          <span className="inline-block bg-primary/8 text-primary text-xs font-semibold px-3 py-1 rounded">
            {pkg.duration}
          </span>
        </div>

        {/* Body */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-8">
          {/* Left: Inclusions + Description */}
          <div>
            <h4 className="font-outfit font-bold text-primary-dark mb-4">What's Included:</h4>
            <ul className="flex flex-col gap-2.5 mb-7">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <i className="fa-solid fa-circle-check text-green-500 mt-0.5 flex-shrink-0"></i>
                  {item}
                </li>
              ))}
            </ul>

            <h4 className="font-outfit font-bold text-primary-dark mb-3">Itinerary Highlights:</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{pkg.description}</p>

            <div className="flex gap-2 flex-wrap mt-4">
              {pkg.highlights.map(h => (
                <span key={h} className="bg-primary/5 text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
                  <i className="fa-solid fa-check mr-1 text-[10px]"></i>{h}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Price + Booking Form */}
          <div className="bg-white border border-slate-100 rounded-xl p-6 flex flex-col shadow-sm">
            {/* Price box */}
            <div className="text-center pb-5 mb-5 border-b border-slate-100">
              <span className="text-xs text-slate-400 uppercase tracking-wide block mb-1">Price starting from</span>
              <span className="font-outfit font-extrabold text-4xl text-primary leading-none block mb-1">{pkg.price}</span>
              <span className="text-[11px] text-slate-400">per person (twin-sharing basis)</span>
            </div>

            {/* Booking mini-form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
              <div>
                <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Your Name *</label>
                <input type="text" value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="John Doe" className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-semibold text-primary-dark mb-1.5 block">WhatsApp / Phone *</label>
                <input type="tel" value={form.phone}
                  onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  placeholder="+94 761 525 926" className={inputCls} />
              </div>
              <button type="submit"
                className="btn-primary-custom justify-center w-full py-3.5 rounded-lg mt-auto text-base">
                <i className="fa-brands fa-whatsapp text-green-400"></i> Inquiry via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

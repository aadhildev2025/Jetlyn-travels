import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useToast } from '../context/ToastContext'

const contactDetails = [
  { icon: 'fa-phone', label: 'Phone Number', value: '+94 761525926', href: 'tel:+94761525926', isLink: true },
  { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp (Direct Chat)', value: 'Chat on WhatsApp', href: 'https://wa.me/94761525926?text=Hi%20Jetlyn%20Travels!', isLink: true, green: true },
  { icon: 'fa-envelope', label: 'Email Address', value: 'info@jetlyntravels.com', href: 'mailto:info@jetlyntravels.com', isLink: true },
  { icon: 'fa-map-location-dot', label: 'Head Office', value: '134/10 Dewala road, Makuluduwa, piliyandala', isLink: false },
]

export default function Contact() {
  const { showToast } = useToast()
  const infoRef = useScrollAnimation('from-right')
  const formRef = useScrollAnimation('from-left')

  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', destination: '', message: '' })
  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone || !form.service) {
      showToast('Please fill all required fields (*).', 'error'); return
    }
    const text = `Hi Jetlyn Travels, I submitted an online inquiry:\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email || 'Not provided'}\n*Service:* ${form.service}\n*Destination:* ${form.destination || 'Any'}\n*Details:* ${form.message || 'No additional details'}`
    showToast('Inquiry submitted! Connecting on WhatsApp...', 'success')
    setTimeout(() => window.open(`https://wa.me/94761525926?text=${encodeURIComponent(text)}`, '_blank'), 1000)
    setForm({ name: '', phone: '', email: '', service: '', destination: '', message: '' })
  }

  const inputCls = 'w-full px-4 py-3 rounded-lg border border-slate-200 text-sm font-inter outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all'

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* Info Column */}
          <div ref={infoRef}>
            <span className="section-subtitle">Reach Out</span>
            <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Get In Touch</h2>
            <p className="text-slate-500 mb-10 text-[1rem]">Have questions about visa documents or custom holiday pricing? Drop us a line or visit our office.</p>

            <div className="flex flex-col gap-6 mb-10">
              {contactDetails.map(d => (
                <div key={d.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center text-lg flex-shrink-0">
                    <i className={`${d.icon.startsWith('fa-brands') ? d.icon : 'fa-solid ' + d.icon}`}></i>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block mb-0.5">{d.label}</span>
                    {d.isLink ? (
                      <a href={d.href} target={d.href?.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className={`font-outfit font-bold text-lg ${d.green ? 'text-green-500' : 'text-primary-dark hover:text-primary'} transition-colors`}>
                        {d.value}
                      </a>
                    ) : (
                      <span className="font-outfit font-bold text-lg text-primary-dark">{d.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden shadow-md">
              <iframe
                src="https://maps.google.com/maps?q=134/10%20Dewala%20road,%20Makuluduwa,%20Piliyandala&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%" height="220" style={{ border: 0 }} allowFullScreen loading="lazy"
                title="Jetlyn Travels Location" referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

          {/* Form Column */}
          <div ref={formRef}
            className="glass-card rounded-2xl p-8 shadow-premium border border-slate-100">
            <h3 className="font-outfit font-bold text-2xl text-primary-dark mb-1">Online Inquiry Form</h3>
            <p className="text-slate-500 text-sm mb-7">A consultant will reach out within 2 hours.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Full Name *</label>
                  <input value={form.name} onChange={set('name')} type="text" placeholder="John Doe" className={inputCls} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Phone Number *</label>
                  <input value={form.phone} onChange={set('phone')} type="tel" placeholder="+94 761 525 926" className={inputCls} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Email Address</label>
                <input value={form.email} onChange={set('email')} type="email" placeholder="john@example.com" className={inputCls} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Service Required *</label>
                  <select value={form.service} onChange={set('service')} className={inputCls}>
                    <option value="" disabled>Select service</option>
                    {['Flight Ticket Booking','Visit Visa Assistance','International Tour Package','Holiday Planning','Travel Consultation'].map(s => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Target Destination</label>
                  <input value={form.destination} onChange={set('destination')} type="text" placeholder="Dubai, Thailand..." className={inputCls} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-primary-dark mb-1.5 block">Additional Details</label>
                <textarea value={form.message} onChange={set('message')} rows={4}
                  placeholder="Tell us about passenger count, dates, visa concerns..."
                  className={`${inputCls} resize-none`}></textarea>
              </div>

              <button type="submit"
                className="btn-primary-custom justify-center py-3.5 rounded-lg text-base w-full">
                <i className="fa-solid fa-paper-plane"></i> Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

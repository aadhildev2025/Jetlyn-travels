import { useScrollAnimation } from '../hooks/useScrollAnimation'

const features = [
  { icon: 'fa-globe', title: 'Worldwide Travel Solutions', desc: 'We cover airline bookings, global accommodation, land packages, and visa filings across all major global regions.' },
  { icon: 'fa-circle-check', title: 'Trusted Service', desc: 'Licensed and verified travel consultants that adhere strictly to industry guidelines and safe transaction principles.' },
  { icon: 'fa-tags', title: 'Affordable Packages', desc: 'Strong wholesale airline rates and custom hotel agreements enable us to pass direct savings to our travelers.' },
  { icon: 'fa-bolt', title: 'Fast Visa Assistance', desc: 'Experienced document-handling team makes filing procedures quick, minimizing rejection rates.' },
  { icon: 'fa-user-gear', title: 'Personalized Support', desc: 'A dedicated operations executive monitors your flight status and transfers throughout your entire journey.' },
]

export default function WhyUs() {
  const textRef = useScrollAnimation('from-right')
  const imgRef = useScrollAnimation('from-left')

  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text column */}
          <div ref={textRef}>
            <span className="section-subtitle">Why Jetlyn Travels</span>
            <h2 className="font-outfit font-bold text-4xl text-primary-dark leading-tight mb-4">
              Fly with Confidence, Plan with Experts
            </h2>
            <p className="text-slate-500 mb-10">
              Our dedication to customer satisfaction makes us the preferred travel service provider for thousands of clients every year.
            </p>
            <div className="flex flex-col gap-7">
              {features.map(f => (
                <div key={f.title} className="flex gap-5">
                  <div className="w-14 h-14 rounded-full bg-primary/5 text-primary flex items-center justify-center text-xl flex-shrink-0">
                    <i className={`fa-solid ${f.icon}`}></i>
                  </div>
                  <div>
                    <h3 className="font-outfit font-bold text-primary-dark mb-1.5">{f.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image column */}
          <div ref={imgRef} className="relative hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?q=80&w=800&auto=format&fit=crop"
              alt="Happy Travelers"
              className="w-full h-[560px] object-cover rounded-2xl shadow-xl"
            />
            {/* Floating card */}
            <div className="absolute -bottom-5 -right-6 glass-card rounded-2xl p-6 shadow-premium text-center max-w-[210px]">
              <span className="font-outfit font-extrabold text-4xl text-primary block leading-none mb-2">99%</span>
              <span className="text-xs font-bold text-primary-dark uppercase tracking-wide">Customer Satisfaction Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

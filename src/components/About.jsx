import { useScrollAnimation } from '../hooks/useScrollAnimation'

const highlights = [
  { icon: 'fa-snowflake', title: 'Sweden & Denmark Focus', desc: 'Dedicated solely to travellers heading to Sweden and Denmark — we know these destinations inside out.' },
  { icon: 'fa-shield-halved', title: 'Founder\'s Personal Touch', desc: '10+ years of living and travelling across Sweden & Denmark — bringing you real, on-the-ground expertise.' },
  { icon: 'fa-stamp', title: 'Schengen Visa Guidance', desc: 'Step-by-step visa support tailored for Sweden and Denmark, handled with care from start to finish.' },
]

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '98%', label: 'Visa Success Rate' },
  { value: '1+', label: 'Year in Business' },
]

export default function About() {
  const imgRef = useScrollAnimation('from-right')
  const textRef = useScrollAnimation('from-left')

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Image Stack */}
          <div ref={imgRef} className="relative h-[460px] hidden lg:block">
            <div className="absolute top-0 left-0 w-3/4 h-[85%] rounded-2xl overflow-hidden shadow-xl">
              <img src="https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800&auto=format&fit=crop"
                alt="Stockholm, Sweden" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-[55%] h-[65%] rounded-2xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=600&auto=format&fit=crop"
                alt="Copenhagen, Denmark" className="w-full h-full object-cover" />
            </div>
            {/* Badge */}
            <div className="absolute bottom-10 -left-5 bg-primary text-white px-6 py-5 rounded-2xl shadow-blue border-b-4 border-accent z-10 flex flex-col items-center text-center">
              <span className="font-outfit font-extrabold text-3xl text-accent leading-none">1+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Year Experience</span>
            </div>
          </div>

          {/* Text */}
          <div ref={textRef}>
            <span className="section-subtitle">Who We Are</span>
            <h2 className="font-outfit font-bold text-4xl text-primary-dark leading-tight mb-5">
              Built for Sweden & Denmark Travellers
            </h2>
            <p className="text-slate-500 text-[1.02rem] mb-8 leading-relaxed">
              <strong className="text-primary-dark">JETLYN TRAVELS</strong> is a young, passionate agency dedicated entirely to{' '}
              <strong className="text-primary-dark">Sweden and Denmark</strong>. While we're new to the industry,
              our founder carries over <strong className="text-primary-dark">10 years of personal ties</strong> — living, exploring, and building connections across both countries —
              turning that deep familiarity into seamless travel experiences for our clients.
            </p>

            <div className="grid grid-cols-1 gap-4 mb-10">
              {highlights.map(h => (
                <div key={h.title} className="flex gap-4 group items-start">
                  <div className="w-11 h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center text-lg flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    <i className={`fa-solid ${h.icon}`}></i>
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-primary-dark mb-0.5">{h.title}</h4>
                    <p className="text-slate-500 text-sm leading-snug">{h.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-10 border-t border-slate-100 pt-8">
              {stats.map(s => (
                <div key={s.label} className="flex flex-col">
                  <span className="font-outfit font-extrabold text-3xl text-primary leading-none mb-1">{s.value}</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

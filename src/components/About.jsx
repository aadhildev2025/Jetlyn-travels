import { useScrollAnimation } from '../hooks/useScrollAnimation'

const highlights = [
  { icon: 'fa-earth-americas', title: 'Global Network', desc: 'Partnerships with top airlines and premium hotels worldwide.' },
  { icon: 'fa-shield-halved', title: 'Trusted Assistance', desc: 'Licensed travel advisory giving you peace of mind every mile.' },
]

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '30+', label: 'Destinations' },
  { value: '98%', label: 'Visa Success Rate' },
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
              <img src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=800&auto=format&fit=crop"
                alt="Travel Planning" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-[55%] h-[65%] rounded-2xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop"
                alt="Destinations" className="w-full h-full object-cover" />
            </div>
            {/* Badge */}
            <div className="absolute bottom-10 -left-5 bg-primary text-white px-6 py-5 rounded-2xl shadow-blue border-b-4 border-accent z-10 flex flex-col items-center text-center">
              <span className="font-outfit font-extrabold text-3xl text-accent leading-none">1+</span>
              <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Year of Excellence</span>
            </div>
          </div>

          {/* Text */}
          <div ref={textRef}>
            <span className="section-subtitle">Who We Are</span>
            <h2 className="font-outfit font-bold text-4xl text-primary-dark leading-tight mb-5">
              Your Gateway to the World
            </h2>
            <p className="text-slate-500 text-[1.02rem] mb-4 leading-relaxed">
              At <strong className="text-primary-dark">JETLYN TRAVELS</strong>, we believe travel has the power to transform.
              With more than a year of dedicated experience, we specialize in smooth, worry-free travel solutions tailored to
              individual travelers, families, and organizations.
            </p>
            <p className="text-slate-500 text-[1.02rem] mb-8 leading-relaxed">
              From securing cheap flight tickets to navigating complex international visa processes, our team works
              tirelessly to open doors to your dream destinations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {highlights.map(h => (
                <div key={h.title} className="flex gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-primary/8 text-primary flex items-center justify-center text-xl flex-shrink-0 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    <i className={`fa-solid ${h.icon}`}></i>
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-primary-dark mb-1">{h.title}</h4>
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

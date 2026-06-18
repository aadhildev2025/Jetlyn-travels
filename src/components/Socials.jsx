import { useScrollAnimation } from '../hooks/useScrollAnimation'

const channels = [
  {
    key: 'fb',
    icon: 'fa-brands fa-facebook-f',
    name: 'Facebook',
    desc: 'Get daily tour alerts and special promotions.',
    href: 'https://facebook.com',
    btnLabel: 'Follow Page',
    iconBg: 'bg-[#1877F2]',
    hoverBtn: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
  },
  {
    key: 'tt',
    icon: 'fa-brands fa-tiktok',
    name: 'TikTok',
    desc: 'Watch fun destination guides and travel hacks.',
    href: 'https://tiktok.com',
    btnLabel: 'Follow Us',
    iconBg: 'bg-black',
    hoverBtn: 'hover:bg-black hover:text-white hover:border-black',
  },
  {
    key: 'ig',
    icon: 'fa-brands fa-instagram',
    name: 'Instagram',
    desc: 'Explore high-res snaps from top destinations.',
    href: 'https://instagram.com',
    btnLabel: 'Follow Us',
    iconBg: 'bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600',
    hoverBtn: 'hover:bg-gradient-to-br hover:from-yellow-400 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-transparent',
  },
]

function ChannelCard({ ch }) {
  const ref = useScrollAnimation()
  return (
    <div ref={ref}
      className="bg-white border border-slate-100 rounded-2xl p-9 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
      <div className={`w-16 h-16 rounded-full ${ch.iconBg} text-white flex items-center justify-center text-2xl mb-5`}>
        <i className={ch.icon}></i>
      </div>
      <h3 className="font-outfit font-bold text-xl text-primary-dark mb-2">{ch.name}</h3>
      <p className="text-slate-500 text-sm mb-6">{ch.desc}</p>
      <a href={ch.href} target="_blank" rel="noopener noreferrer"
        className={`border-2 border-slate-200 text-primary font-outfit font-semibold text-sm px-5 py-2 rounded-full transition-all duration-300 ${ch.hoverBtn}`}>
        {ch.btnLabel}
      </a>
    </div>
  )
}

export default function Socials() {
  const headerRef = useScrollAnimation()

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div ref={headerRef} className="max-w-2xl mx-auto mb-14">
          <span className="section-subtitle">Stay Connected</span>
          <h2 className="font-outfit font-bold text-4xl text-primary-dark mb-4">Follow Jetlyn Travels</h2>
          <p className="text-slate-500">Join our online community for hot ticketing deals, visa updates, and visual travel inspiration.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
          {channels.map(ch => <ChannelCard key={ch.key} ch={ch} />)}
        </div>
      </div>
    </section>
  )
}

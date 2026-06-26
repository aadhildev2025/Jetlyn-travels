import { useState, useEffect } from 'react'
import { ToastProvider } from './context/ToastContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import OurPartners from './components/OurPartners'
import Services from './components/Services'
import Destinations from './components/Destinations'
import Packages from './components/Packages'
import WhyUs from './components/WhyUs'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PackageModal from './components/PackageModal'
import WhatsAppFloat from './components/WhatsAppFloat'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsAndConditions from './components/TermsAndConditions'

function App() {
  const [modalPackage, setModalPackage] = useState(null)
  const [currentView, setCurrentView] = useState('home')

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#/privacy') {
        setCurrentView('privacy')
        window.scrollTo(0, 0)
      } else if (hash === '#/terms') {
        setCurrentView('terms')
        window.scrollTo(0, 0)
      } else {
        setCurrentView('home')
        if (hash.startsWith('#') && hash !== '#' && hash !== '#/privacy' && hash !== '#/terms') {
          const targetId = hash.substring(1)
          setTimeout(() => {
            const element = document.getElementById(targetId)
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' })
            }
          }, 100)
        }
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <ToastProvider>
      <div className="w-full overflow-x-hidden relative">
        <Navbar />
        <main>
          {currentView === 'home' ? (
            <>
              <Hero />
              <About />
              <OurPartners />
              <Services />
              <Destinations />
              <Packages onViewDetails={setModalPackage} />
              <WhyUs />
              <Gallery />
              <Testimonials />
              <Contact />
            </>
          ) : currentView === 'privacy' ? (
            <PrivacyPolicy />
          ) : (
            <TermsAndConditions />
          )}
        </main>
        <Footer />
        <WhatsAppFloat />
        {modalPackage && (
          <PackageModal pkg={modalPackage} onClose={() => setModalPackage(null)} />
        )}
      </div>
    </ToastProvider>
  )
}

export default App

export default function WhatsAppFloat() {
  const waUrl = "https://wa.me/94761525926?text=Hi%20Jetlyn%20Travels!%20I'm%20visiting%20your%20website%20and%20would%20like%20to%20get%20more%20information."

  return (
    <a href={waUrl} target="_blank" rel="noopener noreferrer"
      aria-label="Chat with Jetlyn Travels on WhatsApp"
      className="fixed bottom-7 right-7 z-[999] group">
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulseWa" />

      {/* Button */}
      <div className="relative w-[60px] h-[60px] rounded-full bg-[#25D366] text-white flex items-center justify-center text-2xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-[#128C7E]">
        <i className="fa-brands fa-whatsapp"></i>
      </div>

      {/* Tooltip */}
      <div className="hidden md:block absolute right-[72px] top-1/2 -translate-y-1/2 bg-primary-dark text-white text-xs font-outfit font-bold px-3.5 py-2 rounded-lg whitespace-nowrap
        opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-md pointer-events-none
        after:content-[''] after:absolute after:right-[-5px] after:top-1/2 after:-translate-y-1/2 after:rotate-45 after:w-2.5 after:h-2.5 after:bg-primary-dark">
        Chat with us!
      </div>
    </a>
  )
}

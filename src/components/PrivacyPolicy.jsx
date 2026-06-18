import React, { useEffect } from 'react'

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb / Back Button */}
        <div className="mb-8">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100">
            <i className="fa-solid fa-arrow-left"></i> Back to Homepage
          </a>
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-premium border border-slate-100">
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/5 px-3 py-1.5 rounded-full block w-max mb-4">
            Legal Information
          </span>
          <h1 className="font-outfit font-extrabold text-3xl md:text-4xl text-primary-dark mb-2">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400 mb-8 font-medium">Last updated: June 18, 2026</p>

          <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-[0.95rem] leading-relaxed">
            <p>
              Welcome to <strong className="text-primary-dark">Jetlyn Travels</strong>. We are committed to protecting your privacy and safeguarding your personal information. This Privacy Policy explains how we collect, use, and share your data when you visit our website, book services with us, or utilize our visa consultation and ticketing services.
            </p>

            <hr className="border-slate-100 my-8" />

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">1. Information We Collect</h2>
              <p className="mb-3">
                To provide you with our visa assistance, ticketing, and booking services, we collect personal details that you provide to us:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Personal Identity Details:</strong> Full name, passport number, copy of passports, date of birth, nationality, and gender.</li>
                <li><strong>Contact Information:</strong> Phone number, email address, physical address, and emergency contact details.</li>
                <li><strong>Travel details:</strong> Travel dates, flight details, hotel bookings, itineraries, and visa application history.</li>
                <li><strong>Payment and Financial Information:</strong> Billing addresses, payment receipts, and banking transaction references (note: we do not store raw credit card details directly on our servers).</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">2. How We Use Your Information</h2>
              <p className="mb-3">
                We use the collected information for the following business purposes:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Processing and booking flights, hotels, and vacation packages.</li>
                <li>Submitting official visa applications and consulting on consulate requirements.</li>
                <li>Communicating with you regarding booking confirmations, itinerary updates, and urgent travel alerts.</li>
                <li>Responding to your inquiries via our Online Inquiry Form and WhatsApp.</li>
                <li>Complying with local laws, international immigration rules, and airlines regulations.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">3. Sharing of Your Information</h2>
              <p className="mb-3">
                We only share your personal data with third parties when necessary to fulfill your bookings or meet legal requirements:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Travel Providers:</strong> Airlines, hotels, transport operators, and local tour partners who require your details to complete your bookings.</li>
                <li><strong>Consulates and Visa Agencies:</strong> Embassies, high commissions, or authorized visa centers for processing your travel permissions.</li>
                <li><strong>Service Providers:</strong> Payment processors, tech infrastructure partners, or analytics vendors who support our operations.</li>
                <li><strong>Legal Obligations:</strong> When required by government authorities, border security agencies, or court orders.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">4. Data Security</h2>
              <p>
                We implement robust physical, administrative, and electronic security measures to protect your personal information and sensitive travel documents from unauthorized access, loss, or disclosure. All digital documents submitted for visa assistance are kept secure and are strictly deleted or archived in compliance with our data retention guidelines once the transaction is complete.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">5. Cookies and Tracking</h2>
              <p>
                We use cookies and similar tracking tools to monitor website traffic and usage patterns. This helps us analyze how visitors interact with our services and improve our online experience. You can disable cookies in your browser settings, though doing so might affect certain features of the website.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">6. Your Rights</h2>
              <p>
                You have the right to request access to the personal data we hold about you, request corrections to any inaccuracies, or request the deletion of your personal details (subject to certain booking validation and regulatory constraints). To exercise these rights, please contact our team.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">7. Contact Us</h2>
              <p>
                If you have questions or concerns regarding this Privacy Policy or how your travel data is managed, please reach out to us at:
              </p>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 mt-3 space-y-1">
                <p><strong>Email:</strong> info@jetlyntravels.com</p>
                <p><strong>Phone:</strong> +94 761525926</p>
                <p><strong>Address:</strong> 134/10 Dewala road, Makuluduwa, piliyandala</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Back Button */}
        <div className="mt-8 text-center">
          <a href="#" className="font-outfit font-semibold text-primary hover:text-primary-dark transition-colors">
            Return to Homepage
          </a>
        </div>
      </div>
    </section>
  )
}

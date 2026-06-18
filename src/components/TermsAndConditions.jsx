import React, { useEffect } from 'react'

export default function TermsAndConditions() {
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
            Legal Terms
          </span>
          <h1 className="font-outfit font-extrabold text-3xl md:text-4xl text-primary-dark mb-2">
            Terms & Conditions
          </h1>
          <p className="text-xs text-slate-400 mb-8 font-medium">Last updated: June 18, 2026</p>

          <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-[0.95rem] leading-relaxed">
            <p>
              Please read these Terms and Conditions carefully before using our booking services, flight reservation portal, or visa consultation options. By accessing or purchasing travel services from <strong className="text-primary-dark">Jetlyn Travels</strong>, you agree to comply with and be bound by the terms outlined below.
            </p>

            <hr className="border-slate-100 my-8" />

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">1. Agreement to Terms</h2>
              <p>
                These Terms and Conditions constitute a legally binding agreement between you, the client, and Jetlyn Travels. These terms apply to all users of our site and purchasers of our services. If you are booking on behalf of other travelers, you represent that you have the authority to accept these terms on their behalf.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">2. Bookings, Quotations & Payments</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Quotations:</strong> All price quotes provided are subject to availability at the time of official booking and are not guaranteed until payment is processed and tickets/vouchers are issued.</li>
                <li><strong>Payments:</strong> Full payment or a mutually agreed deposit must be paid by the specified deadline. Failure to pay on time may result in booking cancellations, price increases, or loss of deposit.</li>
                <li><strong>Rates:</strong> Currency conversions fluctuate daily. All local/foreign rates are calculated using official exchange parameters at the date of purchase.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">3. Cancellations, Changes & Refunds</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Provider Policies:</strong> Flight tickets, hotel rooms, and tours are governed by the specific rules of the carrier, hotel, or supplier. Many promotional tickets are non-refundable or incur high change fees.</li>
                <li><strong>Jetlyn Travels Service Fees:</strong> In the event of refunds or booking modifications, Jetlyn Travels reserves the right to charge an administrative fee in addition to any charges levied by the airline or travel provider.</li>
                <li><strong>No-Shows:</strong> No refunds will be provided for passengers who fail to check-in for their flights, tours, or hotel accommodation on time.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">4. Passports, Visas & Health Requirements</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Passport Validity:</strong> It is the passenger's responsibility to ensure that their passport is valid for at least 6 months from the date of return and has sufficient blank pages.</li>
                <li><strong>Visa Applications:</strong> Jetlyn Travels acts as an advisory assistant for visa applications. While we provide guidance based on official regulations, the ultimate decision to grant or deny a visa rests solely with the respective country's embassy or immigration authorities. Jetlyn Travels is not liable for visa rejections or delays.</li>
                <li><strong>Travel Health & Approvals:</strong> Passengers must obtain all necessary vaccines, health certificates, and travel permits required by transit and destination countries.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">5. Travel Insurance</h2>
              <p>
                Jetlyn Travels highly recommends that all travelers purchase comprehensive travel insurance. This insurance should cover medical emergencies, flight cancellations, luggage loss, trip interruptions, and evacuation needs.
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">6. Limitation of Liability</h2>
              <p>
                Jetlyn Travels acts only as an agent for airlines, hotels, tour operators, and other independent contractors. We are not liable for any personal injury, property damage, financial loss, or travel delays caused by the default, negligence, or bankruptcy of these third-party suppliers, or due to events of Force Majeure (including weather, strikes, natural disasters, or pandemics).
              </p>
            </div>

            <div>
              <h2 className="font-outfit font-bold text-xl text-primary-dark mb-3">7. Governing Law</h2>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of Sri Lanka. Any disputes arising from these services shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.
              </p>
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

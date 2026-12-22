"use client";

export function LegalModal({
  isOpen,
  onClose,
  type,
}: {
  isOpen: boolean;
  onClose: () => void;
  type: "policies" | "privacy" | null;
}) {
  if (!isOpen || !type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-cream text-maple-900 border border-maple-900/15 p-6 md:p-10 shadow-2xl no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-maple-900/60 hover:text-rust-500 transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {type === "policies" ? (
          <div>
            <p className="font-brand text-[10px] uppercase tracking-[0.3em] text-rust-500 font-semibold mb-2">
              Zabak Mua
            </p>
            <h2 className="font-serif text-[28px] md:text-[36px] leading-tight mb-6 font-medium">
              Booking Terms & Conditions
            </h2>

            <ol className="flex flex-col gap-4 font-sans text-[13px] md:text-[14px] text-maple-900/85 leading-relaxed list-decimal pl-5">
              <li>A minimum 50% deposit is required to confirm all bookings.</li>
              <li>
                Clients are expected to arrive at their scheduled appointment time. A 30-minute grace period applies, after which appointments may be cancelled without a refund.
              </li>
              <li>
                A ₦5,000 lateness fee may apply if the artist is still available to accommodate late arrivals.
              </li>
              <li>
                Appointments may be rescheduled within three (3) months of the original date, provided at least 48 hours&apos; notice is given.
              </li>
              <li>
                A rescheduling fee of ₦5,000 per client applies to all approved changes.
              </li>
              <li>
                Deposits are non-refundable in the event of client cancellation.
              </li>
              <li>
                Clients who fail to show up without prior notice forfeit their booking and deposit.
              </li>
              <li>
                Outstanding balances must be paid before makeup application begins.
              </li>
            </ol>

            <div className="mt-8 pt-6 border-t border-maple-900/10 font-sans text-[12px] md:text-[13px] text-maple-900/75 leading-relaxed">
              <p className="mb-3">
                <strong className="text-maple-900">PLEASE NOTE:</strong> All rescheduling requests are subject to availability. We encourage clients to plan accordingly and communicate any necessary changes within the stipulated timeframe.
              </p>
              <p>
                By making a booking, clients acknowledge and agree to these terms.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <p className="font-brand text-[10px] uppercase tracking-[0.3em] text-rust-500 font-semibold mb-2">
              Zabak Mua
            </p>
            <h2 className="font-serif text-[28px] md:text-[36px] leading-tight mb-6 font-medium">
              Privacy Policy
            </h2>

            <div className="flex flex-col gap-5 font-sans text-[13px] md:text-[14px] text-maple-900/85 leading-relaxed">
              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">1. Information We Collect</h3>
                <p>
                  When you book with Zabak Mua, we collect personal details you provide such as your name, phone/WhatsApp number, email address, event date, service selected, location preference, and any notes or reference details you share.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">2. How We Use Your Information</h3>
                <p>
                  Your information is used strictly to confirm and manage your appointment, communicate updates, process deposits/balances, and provide the requested makeup service. We may contact you via WhatsApp, phone, or email regarding your booking.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">3. Payments & Security</h3>
                <p>
                  Deposit and balance payments are processed through secure third-party payment providers (such as Paystack). We do not store your full card details on our systems. All payment data is handled by the payment processor under their own security standards.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">4. Sharing & Disclosure</h3>
                <p>
                  We do not sell, rent, or trade your personal information. We only share details with trusted service providers (such as payment processors or booking tools) where necessary to operate the business or comply with legal obligations.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">5. Photos & Portfolio</h3>
                <p>
                  We may photograph finished looks for our portfolio, website, or social media. If you prefer your photos remain private, please let us know before or during your appointment and we will respect your request.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">6. Data Retention & Your Rights (NDPA)</h3>
                <p>
                  In line with the Nigeria Data Protection Act (NDPA) 2023, we keep booking records only as long as necessary for business and legal purposes. You have the right to request access to, correction of, or deletion of your personal details at any time by contacting us on WhatsApp.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-[18px] text-maple-900 mb-1.5">7. Cookies & Website</h3>
                <p>
                  Our website may use basic cookies or analytics to understand traffic and improve the booking experience. These do not identify you personally.
                </p>
              </div>

              <p className="pt-4 border-t border-maple-900/10 text-[12px] text-maple-900/70">
                By using our website or booking a service with Zabak Mua, you consent to this Privacy Policy. For any privacy questions, please message us directly on WhatsApp.
              </p>
            </div>
          </div>
        )}

        {/* FOOTER CTA */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onClose}
            className="bg-rust-500 px-6 py-2.5 font-brand text-[10px] font-bold uppercase tracking-[0.2em] text-cream hover:bg-rust-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

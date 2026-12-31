import LegalPageShell from '@/components/LegalPageShell'

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell eyebrow="Data & Trust" title="Privacy Policy">
      <p>
        Artham Wealth respects the confidentiality of every client, visitor, and partner.
        Information submitted through consultation forms, meeting requests, or newsletter
        signups (such as your name, email address, phone number, and investment interest)
        is used solely to respond to your inquiry and deliver requested advisory support.
      </p>
      <p>
        We do not sell, rent, or trade personal contact details to third parties. Data
        shared for KYC verification, onboarding, or transaction execution is processed only
        through authorised financial market infrastructure and regulated institutions.
      </p>
      <p>
        For questions or requests regarding your personal information, write to{' '}
        <span className="font-semibold text-[#133155]">info@arthamwealth.com</span>.
      </p>
    </LegalPageShell>
  )
}

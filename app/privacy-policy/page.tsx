import LegalPageShell from '@/components/LegalPageShell'

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell eyebrow="Data & Trust" title="Privacy Policy">
      <p>
        Artham Wealth respects the confidentiality of every client, visitor, and partner.
        Information submitted through consultation forms or portal access requests (such as
        your name, email address, phone number, and investment objective) is used solely to
        respond to your inquiry and facilitate KYC or mutual fund transactions.
      </p>
      <p>
        We never sell, rent, or trade personal contact details to third parties. Data
        shared for KYC verification, onboarding, or transaction execution is processed only
        through authorised Registrar &amp; Transfer Agents and regulated market
        infrastructure.
      </p>
      <p>
        For questions regarding your personal information, write to{' '}
        <span className="font-semibold text-[#133155]">barendra.karmakar@gmail.com</span>.
      </p>
    </LegalPageShell>
  )
}

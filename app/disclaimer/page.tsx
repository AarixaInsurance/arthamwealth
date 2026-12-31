import LegalPageShell from '@/components/LegalPageShell'

export default function DisclaimerPage() {
  return (
    <LegalPageShell eyebrow="Regulatory Notice" title="Disclaimer">
      <p>
        Mutual fund investments are subject to market risks. Please read the Scheme
        Information Document (SID), Statement of Additional Information (SAI), and Key
        Information Memorandum (KIM) carefully before investing. Past performance is not
        indicative of future returns.
      </p>
      <p>
        Information, calculators, and articles published on this website are for educational
        and informational purposes only and do not constitute an offer, solicitation, or
        personalised tax or legal advice. Prospective investors should assess their risk
        profile, liquidity needs, and investment horizon before taking any financial decision.
      </p>
      <p>
        Insurance, corporate fixed deposits, bonds, PMS, AIF, and financing solutions are
        subject to the terms, conditions, underwriting criteria, and regulatory disclosures
        of the respective product issuers.
      </p>
    </LegalPageShell>
  )
}

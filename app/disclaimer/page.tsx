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
        Information and calculators published on this website are for educational and
        planning purposes only and do not constitute a guarantee of returns or an offer or
        solicitation. Prospective investors should review their risk appetite, liquidity
        needs, and investment horizon before making any financial decision.
      </p>
      <p>
        Artham Wealth (ARN-99986 | EUIN: E120107), led by Barendra Narayan Karmakar, acts
        strictly as an AMFI-registered Mutual Fund Distributor providing mutual fund
        distribution and execution services. Insurance and fixed-income products are
        subject to the terms and regulatory conditions of the respective issuers.
      </p>
    </LegalPageShell>
  )
}

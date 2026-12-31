import LegalPageShell from '@/components/LegalPageShell'

export default function GrievancePage() {
  return (
    <LegalPageShell eyebrow="Investor Support" title="Investor Grievance Redressal">
      <p>
        Artham Wealth is committed to prompt, fair, and transparent resolution of every
        client and partner service request.
      </p>
      <div className="bg-[#F7F6F2] border border-[#DDD9CE] p-6 space-y-2 text-sm text-[#133155]">
        <p>
          <strong>Compliance &amp; Grievance Desk:</strong> Artham Wealth Client Care
        </p>
        <p>
          <strong>Email:</strong> info@arthamwealth.com
        </p>
        <p>
          <strong>Response Window:</strong> Initial acknowledgment within 2 business days;
          resolution tracking until closure.
        </p>
      </div>
      <p>
        Investors may also escalate unresolved mutual fund service matters through SEBI
        SCORES (https://scores.sebi.gov.in) or the respective Asset Management Company
        grievance cell.
      </p>
    </LegalPageShell>
  )
}

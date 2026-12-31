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
          <strong>Distributor / ARN Holder:</strong> Barendra Narayan Karmakar (ARN-99986 | EUIN: E120107)
        </p>
        <p>
          <strong>Office:</strong> GA 85, 837 Rajdanga Main Road, Kolkata - 700107
        </p>
        <p>
          <strong>Phone:</strong> +91 98044 21440
        </p>
        <p>
          <strong>Email:</strong> barendra.karmakar@gmail.com
        </p>
      </div>
      <p>
        Investors may also escalate unresolved mutual fund service matters through SEBI
        SCORES (https://scores.sebi.gov.in), SMART ODR (https://smartodr.in), or the
        respective Asset Management Company grievance cell.
      </p>
    </LegalPageShell>
  )
}

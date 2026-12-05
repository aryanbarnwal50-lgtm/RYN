import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { AppRoute } from '../components/Navbar';

interface CaseStudiesPageProps {
  onApplyCaseScope: (serviceNames: string[]) => void;
  onNavigate: (path: AppRoute) => void;
}

const BENCHMARK_LEDGER = [
  {
    client: 'Aarav Homes & Infra',
    sector: 'Real Estate · Pune & Mumbai',
    channels: 'Lead Gen · Landing Pages · Video Shoot',
    baseline: '₹555 / unverified portal lead',
    result: '₹310 / OTP lead · ₹18.4 Cr bookings',
    window: '6 Months',
  },
  {
    client: 'Vanaura Botanicals',
    sector: 'Ayurvedic Skincare D2C · Bengaluru',
    channels: 'UGC Ads · AI Video · Shopify · Social',
    baseline: '₹14L / mo · 2.1x ROAS',
    result: '₹62L / mo · 4.6x blended ROAS',
    window: '7 Months',
  },
  {
    client: 'FinEdge Capital',
    sector: 'SME Lending · Gurugram',
    channels: 'Lead Gen · Graphic Design · Content',
    baseline: 'High CPL · low LinkedIn inbound',
    result: '₹15.8 Cr pipeline · -39% cost per SQL',
    window: '5 Months',
  },
  {
    client: 'Prana Dental & Aesthetics',
    sector: 'Multi-City Clinics · Mumbai & Hyderabad',
    channels: 'Lead Gen · Landing Pages · AI Video',
    baseline: '32 consultations / mo',
    result: '148 consultations / mo · 4.1x ROI',
    window: '4 Months',
  },
];

export function CaseStudiesPage({
  onApplyCaseScope,
  onNavigate,
}: CaseStudiesPageProps) {
  return (
    <div>
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1E40AF] mb-3">
            RYN Marketing Agency · Case Studies
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1
                className="font-display font-bold tracking-tight text-[#0B0D12] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Verified growth across Indian D2C, real estate, and B2B brands.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#475569] leading-[1.6]">
                Every campaign is tracked against real INR revenue, cost per
                qualified lead, and showroom or checkout conversion—never empty
                reach metrics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseStudiesSection onApplyCaseScope={onApplyCaseScope} />

      {/* Verified Performance Ledger Table */}
      <section className="py-20 md:py-24 bg-[#FAFAFB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#1E40AF] mb-2">
                Performance Ledger
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0B0D12]">
                Before &amp; after Indian client benchmarks
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              Request Custom Audit
            </button>
          </div>

          <div className="bg-white border border-[#E2E5EB] rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-[#E2E5EB] text-xs font-semibold text-[#64748B]">
                  <th className="py-4 px-6">Client</th>
                  <th className="py-4 px-6">Sector &amp; City</th>
                  <th className="py-4 px-6">Services Deployed</th>
                  <th className="py-4 px-6">Starting Baseline</th>
                  <th className="py-4 px-6">Verified Outcome</th>
                  <th className="py-4 px-6 text-right">Timeframe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5EB] text-sm">
                {BENCHMARK_LEDGER.map((row) => (
                  <tr key={row.client} className="hover:bg-[#FAFAFB] transition-colors">
                    <td className="py-4 px-6 font-semibold text-[#0B0D12]">
                      {row.client}
                    </td>
                    <td className="py-4 px-6 text-[#475569]">{row.sector}</td>
                    <td className="py-4 px-6 text-[#475569]">{row.channels}</td>
                    <td className="py-4 px-6 font-mono text-xs text-[#64748B] tabular-nums">
                      {row.baseline}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                      {row.result}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-[#0B0D12] text-right tabular-nums">
                      {row.window}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

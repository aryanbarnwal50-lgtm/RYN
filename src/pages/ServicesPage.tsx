import { ArrowRight } from 'lucide-react';
import { AppRoute } from '../components/Navbar';
import { ServicesSection } from '../components/ServicesSection';
import { MarketingService } from '../data/agencyData';

interface ServicesPageProps {
  selectedServiceIds: string[];
  onToggleServiceInBrief: (serviceId: string) => void;
  onInspectService: (service: MarketingService) => void;
  onNavigate: (path: AppRoute) => void;
}

export function ServicesPage({
  selectedServiceIds,
  onToggleServiceInBrief,
  onInspectService,
  onNavigate,
}: ServicesPageProps) {
  return (
    <div>
      {/* Dedicated Services Page Header */}
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1E40AF] mb-3">
            RYN Marketing Agency · Services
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
                End-to-end digital marketing, video production, and web services for India.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#475569] leading-[1.6]">
                From Lead Generation and UGC/AI Video Ads to Websites and Graphic
                Design—add any services below to your custom INR proposal brief.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ServicesSection
        selectedServiceIds={selectedServiceIds}
        onToggleServiceInBrief={onToggleServiceInBrief}
        onInspectService={onInspectService}
      />

      {/* Action Bar for Brief Continuation */}
      <section className="py-12 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="bg-[#0B0D12] text-white rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-[#60A5FA] tabular-nums mb-2">
                {selectedServiceIds.length} Service
                {selectedServiceIds.length === 1 ? '' : 's'} Selected in Project Brief
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                Ready for a tailored 90-day scope and investment estimate?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/pricing')}
                className="px-5 py-3 text-sm font-semibold text-white border border-[#334155] hover:border-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Compare Pricing
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Continue to Contact Brief</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

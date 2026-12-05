import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface CaseStudiesSectionProps {
  onApplyCaseScope: (serviceNames: string[]) => void;
}

export function CaseStudiesSection({ onApplyCaseScope }: CaseStudiesSectionProps) {
  const [activeId, setActiveId] = useState<string>(CASE_STUDIES[0].id);
  const activeCase: CaseStudy =
    CASE_STUDIES.find((c) => c.id === activeId) ?? CASE_STUDIES[0];

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-white border-b border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Verified Client Outcomes
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Measured pipeline and revenue impact across B2B and consumer brands.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select case study"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F3F6] border border-[#E2E5EB] rounded-xl self-start md:self-auto"
          >
            {CASE_STUDIES.map((study) => {
              const isSelected = study.id === activeCase.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(study.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isSelected
                      ? 'bg-white text-[#0B0D12] shadow-xs'
                      : 'text-[#475569] hover:text-[#0B0D12]'
                  }`}
                >
                  {study.client}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Case Study Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border border-[#E2E5EB] rounded-2xl p-6 sm:p-8 md:p-10 bg-[#FAFAFB]">
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E2E5EB] bg-[#F1F3F6] min-h-[260px]">
            <ResilientImage
              src={activeCase.image}
              alt={activeCase.imageAlt}
              className="w-full h-full object-cover"
              aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#64748B] mb-3">
                {activeCase.client}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeCase.industry}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeCase.timeframe}
              </p>

              <h3
                className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0B0D12] leading-[1.18] mb-6"
                style={{ textWrap: 'balance' }}
              >
                {activeCase.headline}
              </h3>

              {/* Quantified Outcome Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-y border-[#E2E5EB] mb-6">
                <div>
                  <span className="block font-display text-2xl md:text-3xl font-bold text-[#1E40AF] tabular-nums mb-1">
                    {activeCase.primaryMetric}
                  </span>
                  <span className="text-xs text-[#475569]">
                    {activeCase.primaryMetricLabel}
                  </span>
                </div>
                {activeCase.secondaryMetrics.map((m) => (
                  <div key={m.label}>
                    <span className="block font-display text-2xl md:text-3xl font-bold text-[#0B0D12] tabular-nums mb-1">
                      {m.value}
                    </span>
                    <span className="text-xs text-[#475569]">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
                <div>
                  <h4 className="text-xs font-semibold text-[#0B0D12] mb-2">
                    Starting Challenge
                  </h4>
                  <p className="text-sm text-[#475569] leading-[1.6]">
                    {activeCase.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#0B0D12] mb-2">
                    RYN Execution
                  </h4>
                  <p className="text-sm text-[#475569] leading-[1.6]">
                    {activeCase.execution}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#E2E5EB] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#64748B]">
                Channels deployed:{' '}
                <span className="text-[#0B0D12] font-medium">
                  {activeCase.servicesUsed.join(' · ')}
                </span>
              </p>

              <button
                type="button"
                onClick={() => onApplyCaseScope(activeCase.servicesUsed)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] rounded-sm"
              >
                <span>Build a Similar Scope</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

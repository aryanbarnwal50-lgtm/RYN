import { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  MARKETING_SERVICES,
  MarketingService,
  ServiceCategory,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedServiceIds: string[];
  onToggleServiceInBrief: (serviceId: string) => void;
  onInspectService: (service: MarketingService) => void;
}

const CATEGORY_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (9)' },
  { id: 'performance', label: 'Performance & Leads' },
  { id: 'video-ugc', label: 'Video & UGC Studio' },
  { id: 'social-design', label: 'Social & Design' },
];

export function ServicesSection({
  selectedServiceIds,
  onToggleServiceInBrief,
  onInspectService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? MARKETING_SERVICES
      : MARKETING_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-20 md:py-28 border-b border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Capabilities &amp; Services
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12] mb-4"
              style={{ textWrap: 'balance' }}
            >
              All nine digital growth, video, and web services under one roof.
            </h2>
            <p className="text-base text-[#475569] leading-[1.65]">
              Partner with RYN Marketing Agency for a single service or combine lead
              generation, UGC/AI video, social media, and web builds into one unified
              retainer.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter digital marketing services"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F3F6] border border-[#E2E5EB] rounded-xl self-start lg:self-auto"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                    isActive
                      ? 'bg-white text-[#0B0D12] shadow-xs'
                      : 'text-[#475569] hover:text-[#0B0D12]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            activeCategory === 'all'
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleServices.map((service) => {
            const isWide = activeCategory === 'all' && service.span === 'wide';
            const isSelected = selectedServiceIds.includes(service.id);

            return (
              <article
                key={service.id}
                className={`group bg-white border border-[#E2E5EB] rounded-xl p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#CBD5E1] ${
                  isWide ? 'lg:col-span-2' : 'col-span-1'
                }`}
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex items-center justify-between gap-4 text-xs text-[#64748B] mb-4">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono font-medium text-[#0B0D12] tabular-nums">
                        {service.number}.
                      </span>
                      <span className="truncate">{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{service.timeline}</span>
                    </div>
                  </div>

                  <div
                    className={
                      isWide && service.image
                        ? 'grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch'
                        : ''
                    }
                  >
                    <div className={isWide && service.image ? 'md:col-span-7' : ''}>
                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-[#0B0D12] mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm md:text-[15px] text-[#475569] leading-[1.6] mb-5">
                        {service.summary}
                      </p>

                      <ul className="space-y-2 mb-6 text-sm text-[#334155]">
                        {service.deliverables.slice(0, isWide ? 4 : 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 w-2.5 h-[1.5px] bg-[#1E40AF] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {isWide && service.image && (
                      <div className="md:col-span-5 rounded-lg overflow-hidden border border-[#E2E5EB] bg-[#F1F3F6] min-h-[200px]">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt ?? service.title}
                          className="w-full h-full object-cover"
                          aspectClassName="aspect-[4/3] md:h-full"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Outcome Metric + Working Interactive Controls */}
                <div className="pt-5 mt-2 border-t border-[#E2E5EB] flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-[#0B0D12] tabular-nums">
                    {service.outcomeMetric}
                  </span>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleServiceInBrief(service.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                        isSelected
                          ? 'bg-[#0B0D12] text-white border-[#0B0D12]'
                          : 'bg-[#FAFAFB] text-[#0B0D12] border-[#E2E5EB] hover:border-[#0B0D12]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>In Brief</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add to Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onInspectService(service)}
                      className="inline-flex items-center gap-1 py-2 text-xs font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] rounded-sm"
                    >
                      <span>View Scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

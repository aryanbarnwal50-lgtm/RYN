import { ArrowDownRight } from 'lucide-react';
import { IMPACT_METRICS } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
  onExploreServicesClick: () => void;
}

export function HeroSection({
  onScheduleClick,
  onExploreServicesClick,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* 2-Column Hero Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-medium text-[#475569] mb-5">
                RYN Marketing Agency
                <span aria-hidden="true" className="mx-2 text-[#94A3B8]">
                  ·
                </span>
                Mumbai, Bengaluru &amp; Delhi NCR · Serving Pan-India
              </p>

              <h1
                className="font-display font-bold tracking-tight text-[#0B0D12] leading-[1.06] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Lead generation, video production, and web engineering built for Indian brands.
              </h1>

              <p className="text-base md:text-lg text-[#475569] leading-[1.65] max-w-[60ch] mb-8">
                RYN Marketing Agency brings performance lead generation, social media
                management, commercial video shoots, AI &amp; UGC ad creation, graphic
                design, and high-converting websites together under one Indian team.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onScheduleClick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                Schedule Discovery Call
              </button>

              <button
                type="button"
                onClick={onExploreServicesClick}
                className="inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-[#0B0D12] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF] rounded-sm"
              >
                <span>Explore All 9 Services</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] md:min-h-[360px] rounded-xl overflow-hidden border border-[#E2E5EB] bg-[#F1F3F6]">
              <ResilientImage
                src="/src/assets/images/hero_ryn_studio_1796412817565.jpg"
                alt="RYN Marketing Agency strategy and creative team reviewing Indian campaign performance"
                className="w-full h-full object-cover"
                aspectClassName="aspect-video lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Strip Below Hero Split */}
        <div className="mt-14 md:mt-16 pt-10 border-t border-[#E2E5EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col">
              <span className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] tabular-nums mb-2">
                {metric.value}
              </span>
              <p className="text-sm text-[#475569] leading-relaxed">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRoute } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { ResilientImage } from '../components/ResilientImage';
import {
  CASE_STUDIES,
  CLIENT_TESTIMONIALS,
  MARKETING_SERVICES,
} from '../data/agencyData';

interface HomePageProps {
  onNavigate: (path: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = MARKETING_SERVICES.slice(0, 4);
  const featuredCase = CASE_STUDIES[0];
  const featuredTestimonial = CLIENT_TESTIMONIALS[0];

  return (
    <div>
      <HeroSection
        onScheduleClick={() => onNavigate('/contact')}
        onExploreServicesClick={() => onNavigate('/services')}
      />

      {/* Capabilities Preview */}
      <section className="py-20 md:py-24 border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1E40AF] mb-3">
                Full-Spectrum Capabilities
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Nine specialized practices built to scale Indian businesses.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View All 9 Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-[#E2E5EB] rounded-xl p-7 flex flex-col justify-between hover:border-[#CBD5E1] transition-colors"
              >
                <div>
                  <p className="text-xs text-[#64748B] mb-3">
                    <span className="font-mono font-medium text-[#0B0D12] tabular-nums">
                      {service.number}.
                    </span>{' '}
                    {service.categoryLabel}
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    {service.timeline}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B0D12] tracking-tight mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-[1.6] mb-5">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E5EB] flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-medium text-[#0B0D12] tabular-nums">
                    {service.outcomeMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Study & Adjacent Testimonial */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#1E40AF] mb-3">
                Verified India Results
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Recent client transformation
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/work')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Browse All Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#E2E5EB] rounded-2xl p-6 sm:p-8 bg-[#FAFAFB]">
            <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E2E5EB] min-h-[240px]">
              <ResilientImage
                src={featuredCase.image}
                alt={featuredCase.imageAlt}
                className="w-full h-full object-cover"
                aspectClassName="aspect-[4/3] lg:h-full"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#64748B] mb-2">
                  {featuredCase.client}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {featuredCase.industry}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {featuredCase.timeframe}
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0B0D12] mb-5">
                  {featuredCase.headline}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-5 border-y border-[#E2E5EB] mb-6">
                  <div>
                    <span className="block font-display text-2xl font-bold text-[#1E40AF] tabular-nums">
                      {featuredCase.primaryMetric}
                    </span>
                    <span className="text-xs text-[#475569]">
                      {featuredCase.primaryMetricLabel}
                    </span>
                  </div>
                  {featuredCase.secondaryMetrics.map((m) => (
                    <div key={m.label}>
                      <span className="block font-display text-2xl font-bold text-[#0B0D12] tabular-nums">
                        {m.value}
                      </span>
                      <span className="text-xs text-[#475569]">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <blockquote className="text-sm text-[#334155] leading-relaxed">
                “{featuredTestimonial.quote}”
                <footer className="mt-2 text-xs font-semibold text-[#0B0D12]">
                  {featuredTestimonial.author} — {featuredTestimonial.role},{' '}
                  {featuredTestimonial.organization}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Final Multi-Page CTA Strip */}
      <section className="py-20 md:py-24 bg-[#0B0D12] text-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.14] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Ready to scale leads, video ads, and revenue across India?
            </h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Explore our transparent INR retainer plans or build a custom service
              scope with our Mumbai, Bengaluru, and Delhi NCR strategy partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Schedule Discovery Call
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="px-6 py-3.5 text-sm font-semibold text-white border border-[#334155] hover:border-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View INR Pricing
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

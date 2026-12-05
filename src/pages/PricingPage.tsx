import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AppRoute } from '../components/Navbar';
import { AGENCY_FAQS, ENGAGEMENT_MODELS } from '../data/agencyData';

interface PricingPageProps {
  onSelectModelAndContact: (modelId: string) => void;
  onNavigate: (path: AppRoute) => void;
}

export function PricingPage({
  onSelectModelAndContact,
  onNavigate,
}: PricingPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div>
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1E40AF] mb-3">
            RYN Marketing Agency · Engagement Models &amp; INR Pricing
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
                Transparent INR retainers built for Indian growth teams.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#475569] leading-[1.6]">
                Clear monthly retainers with GST billing, zero ad-spend markups, and
                defined weekly deliverables across video, design, ads, and web.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 md:py-24 bg-[#FAFAFB] border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_MODELS.map((model) => {
              const isFeatured = model.id === 'full-funnel';
              return (
                <article
                  key={model.id}
                  className={`rounded-2xl p-8 flex flex-col justify-between border ${
                    isFeatured
                      ? 'bg-[#0B0D12] text-white border-[#0B0D12]'
                      : 'bg-white text-[#0B0D12] border-[#E2E5EB]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-medium mb-3 ${
                        isFeatured ? 'text-[#60A5FA]' : 'text-[#64748B]'
                      }`}
                    >
                      {model.tag}
                    </p>
                    <h2 className="font-display text-2xl font-bold tracking-tight mb-2">
                      {model.name}
                    </h2>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="font-display text-3xl font-bold tabular-nums">
                        {model.startingRate}
                      </span>
                      <span
                        className={`text-xs ${
                          isFeatured ? 'text-[#94A3B8]' : 'text-[#64748B]'
                        }`}
                      >
                        starting investment
                      </span>
                    </div>

                    <p
                      className={`text-sm leading-[1.65] mb-6 ${
                        isFeatured ? 'text-[#CBD5E1]' : 'text-[#475569]'
                      }`}
                    >
                      {model.summary}
                    </p>

                    <div
                      className={`pt-5 border-t mb-6 ${
                        isFeatured ? 'border-[#1E2430]' : 'border-[#E2E5EB]'
                      }`}
                    >
                      <p
                        className={`text-xs font-semibold mb-3 ${
                          isFeatured ? 'text-white' : 'text-[#0B0D12]'
                        }`}
                      >
                        Included in Scope
                      </p>
                      <ul className="space-y-2.5 text-sm">
                        {model.included.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`mt-2.5 w-2.5 h-[1.5px] shrink-0 ${
                                isFeatured ? 'bg-[#60A5FA]' : 'bg-[#1E40AF]'
                              }`}
                            />
                            <span
                              className={
                                isFeatured ? 'text-[#E2E8F0]' : 'text-[#334155]'
                              }
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <p
                      className={`text-xs mb-5 ${
                        isFeatured ? 'text-[#94A3B8]' : 'text-[#64748B]'
                      }`}
                    >
                      Best for: {model.bestFor}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectModelAndContact(model.id)}
                      className={`w-full py-3 px-5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        isFeatured
                          ? 'bg-[#1E40AF] hover:bg-[#1D4ED8] text-white'
                          : 'bg-[#0B0D12] hover:bg-[#1E293B] text-white'
                      }`}
                    >
                      Configure {model.name}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement FAQs */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Commercial Terms
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B0D12] mb-4">
              Common questions on retainers and ownership.
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              Need a custom procurement structure or multi-brand arrangement? Speak
              directly with our managing partners.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="text-sm font-semibold text-[#1E40AF] hover:underline cursor-pointer"
            >
              Contact our commercial team
            </button>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E5EB] border-y border-[#E2E5EB]">
            {AGENCY_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base md:text-lg font-bold text-[#0B0D12]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#475569] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#475569] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm md:text-base text-[#475569] leading-[1.65] max-w-2xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

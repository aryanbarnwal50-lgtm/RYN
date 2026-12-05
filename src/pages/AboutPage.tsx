import { ApproachTestimonialsSection } from '../components/ApproachTestimonialsSection';
import { AppRoute } from '../components/Navbar';
import { ResilientImage } from '../components/ResilientImage';
import {
  IMPACT_METRICS,
  LEADERSHIP_TEAM,
  OFFICE_LOCATIONS,
} from '../data/agencyData';

interface AboutPageProps {
  onNavigate: (path: AppRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* About Hero Split */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-24 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#1E40AF] mb-3">
                  About RYN Marketing Agency
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-[#0B0D12] leading-[1.08] mb-6"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                    textWrap: 'balance',
                  }}
                >
                  Built for Indian businesses tired of disconnected freelancers and agencies.
                </h1>
                <p className="text-base text-[#475569] leading-[1.65] mb-5">
                  Most Indian brands have to hire one vendor for video shoots, another
                  for graphic design, a third for website development, and a separate
                  agency for Meta and Google ads—leading to slow turnarounds and
                  finger-pointing when leads drop.
                </p>
                <p className="text-base text-[#475569] leading-[1.65] mb-8">
                  RYN Marketing Agency brings all nine core disciplines under one roof
                  across Mumbai, Bengaluru, and Delhi NCR—combining performance lead
                  generation, UGC &amp; AI video production, social media management,
                  and fast web engineering in one weekly sprint.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Speak With Our India Team
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] md:min-h-[380px] rounded-xl overflow-hidden border border-[#E2E5EB] bg-[#F1F3F6]">
                <ResilientImage
                  src="/src/assets/images/hero_ryn_studio_1796412817565.jpg"
                  alt="RYN Marketing Agency leadership and creative team collaborating in Mumbai studio"
                  className="w-full h-full object-cover"
                  aspectClassName="aspect-video lg:h-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-[#E2E5EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.value}>
                <span className="block font-display text-3xl font-bold text-[#0B0D12] tabular-nums mb-1.5">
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

      {/* Leadership Team */}
      <section className="py-20 md:py-24 bg-[#FAFAFB] border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">Leadership</p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Senior partners directly leading your strategy, shoots, and web builds.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.name}
                className="bg-white border border-[#E2E5EB] rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#64748B] mb-2">
                    {leader.office}
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    {leader.specialty}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B0D12] mb-1">
                    {leader.name}
                  </h3>
                  <p className="text-sm font-medium text-[#1E40AF] mb-4">
                    {leader.role}
                  </p>
                  <p className="text-sm text-[#475569] leading-[1.65]">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ApproachTestimonialsSection />

      {/* India Studios */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Pan-India Presence
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B0D12]">
              Three production &amp; growth studios serving clients across India.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.city}
                className="border border-[#E2E5EB] rounded-xl p-7 bg-[#FAFAFB] flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium text-[#64748B] mb-2">
                    {office.region}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0B0D12] mb-3">
                    {office.city}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-4">
                    {office.address}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E5EB] space-y-1.5">
                  <p className="text-xs text-[#64748B]">{office.focus}</p>
                  <p className="text-xs font-mono text-[#0B0D12] tabular-nums">
                    {office.phone}
                  </p>
                  <a
                    href={`mailto:${office.email}`}
                    className="inline-block text-sm font-semibold text-[#1E40AF] hover:underline"
                  >
                    {office.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { APPROACH_STEPS, CLIENT_TESTIMONIALS } from '../data/agencyData';

export function ApproachTestimonialsSection() {
  return (
    <>
      {/* Operating Cadence on Deep Obsidian Canvas */}
      <section id="approach" className="py-20 md:py-28 bg-[#0B0D12] text-[#F8FAFC]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#60A5FA] mb-3 tracking-wide">
              How RYN Operates
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.12] mb-4"
              style={{ textWrap: 'balance' }}
            >
              A disciplined 90-day operating cadence built for compounding returns.
            </h2>
            <p className="text-base text-[#CBD5E1] leading-[1.65] tracking-[0.005em]">
              Senior strategists, media buyers, SEO engineers, and creative directors
              work inside one shared sprint cycle—eliminating vendor handoffs and
              attribution blind spots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="border border-[#1E2430] bg-[#11151E] rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-5">
                    <span className="font-mono font-medium text-[#60A5FA] tabular-nums">
                      {step.number}.
                    </span>
                    <span>{step.duration}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white tracking-tight mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-[1.65] tracking-[0.005em] mb-6">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E2430]">
                  <p className="text-xs text-[#94A3B8] mb-1">Core Output</p>
                  <p className="text-xs font-medium text-white leading-relaxed">
                    {step.deliverable}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attributable Client Testimonials */}
      <section
        id="testimonials"
        className="py-20 md:py-28 bg-[#FAFAFB] border-b border-[#E2E5EB]"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Client Perspectives
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Trusted by revenue and marketing leaders who measure every dollar.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CLIENT_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-white border border-[#E2E5EB] rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums mb-4">
                    {item.verifiedImpact}
                  </p>
                  <blockquote className="text-[15px] text-[#1E293B] leading-[1.65] mb-7">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="pt-5 border-t border-[#E2E5EB]">
                  <div className="font-display text-sm font-bold text-[#0B0D12]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {item.role}
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    {item.organization}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

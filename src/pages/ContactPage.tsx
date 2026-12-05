import { ContactScopeSection } from '../components/ContactScopeSection';
import { OFFICE_LOCATIONS } from '../data/agencyData';

interface ContactPageProps {
  selectedServiceIds: string[];
  onToggleServiceInBrief: (serviceId: string) => void;
}

export function ContactPage({
  selectedServiceIds,
  onToggleServiceInBrief,
}: ContactPageProps) {
  return (
    <div>
      <section className="pt-14 pb-12 md:pt-20 md:pb-16 bg-white border-b border-[#E2E5EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1E40AF] mb-3">
            RYN Marketing Agency · Contact Us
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
                Speak with our India growth partners about your next campaign.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base text-[#475569] leading-[1.6]">
                Configure your service brief below or connect directly with our
                studios in Mumbai, Bengaluru, and Delhi NCR.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactScopeSection
        selectedServiceIds={selectedServiceIds}
        onToggleServiceInBrief={onToggleServiceInBrief}
      />

      {/* India Studio Directory */}
      <section className="py-16 md:py-20 bg-[#FAFAFB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <h2 className="font-display text-2xl font-bold text-[#0B0D12] mb-8">
            India Studios &amp; Direct Contacts
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICE_LOCATIONS.map((office) => (
              <div
                key={office.city}
                className="bg-white border border-[#E2E5EB] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#64748B] mb-1">{office.region}</p>
                  <h3 className="font-display text-xl font-bold text-[#0B0D12] mb-2">
                    {office.city}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-4">
                    {office.address}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E5EB] space-y-1">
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

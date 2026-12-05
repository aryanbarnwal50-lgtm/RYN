import { FormEvent, useState } from 'react';
import { AlertCircle, Check, CheckCircle2 } from 'lucide-react';
import { MARKETING_SERVICES } from '../data/agencyData';

interface ContactScopeSectionProps {
  selectedServiceIds: string[];
  onToggleServiceInBrief: (serviceId: string) => void;
}

const BUDGET_TIERS = [
  '₹25k–₹60k / mo',
  '₹60k–₹1.5L / mo',
  '₹1.5L–₹4L / mo',
  '₹4L+ / mo',
];

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  company?: string;
  services?: string;
}

export function ContactScopeSection({
  selectedServiceIds,
  onToggleServiceInBrief,
}: ContactScopeSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState(BUDGET_TIERS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (!digitsOnly || digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!company.trim()) {
      nextErrors.company = 'Please enter your business name or website.';
    }
    if (selectedServiceIds.length === 0) {
      nextErrors.services = 'Select at least one service to include in your proposal.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const reference = `RYN-IN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(reference);
  };

  const selectedServiceTitles = MARKETING_SERVICES.filter((s) =>
    selectedServiceIds.includes(s.id)
  ).map((s) => s.title);

  return (
    <section id="contact" className="py-20 md:py-28 bg-white border-b border-[#E2E5EB]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Discovery Call Expectations */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1E40AF] mb-3">
              Start a Conversation
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#0B0D12] leading-[1.12] mb-5"
              style={{ textWrap: 'balance' }}
            >
              Build your custom growth scope with RYN Marketing Agency.
            </h2>
            <p className="text-base text-[#475569] leading-[1.65] mb-8">
              Select the services you need—whether Lead Generation, Social Media,
              Video Shoots, UGC/AI Ads, or Website Development—and our Mumbai,
              Bengaluru, or Delhi NCR partners will reply within one business day.
            </p>

            <div className="space-y-6 pt-6 border-t border-[#E2E5EB]">
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B0D12] mb-1">
                  01. Direct Partner Call — No Junior Sales Scripts
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Speak directly with the performance marketers, creative directors,
                  and web leads who will execute your account.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B0D12] mb-1">
                  02. Transparent INR Proposal &amp; Shoot Plan
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Receive a clear monthly retainer breakdown, GST-ready quotation,
                  and 90-day deliverables checklist within 24 hours of your call.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#0B0D12] mb-1">
                  Direct Desk (India)
                </h3>
                <p className="text-sm text-[#475569]">
                  <a
                    href="mailto:hello@rynmarketing.in"
                    className="font-medium text-[#0B0D12] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#1E40AF]"
                  >
                    hello@rynmarketing.in
                  </a>
                  <span aria-hidden="true" className="mx-2 text-[#94A3B8]">
                    ·
                  </span>
                  +91 22 4890 3100
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scope Builder & Validated Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FAFAFB] border border-[#E2E5EB] rounded-2xl p-6 sm:p-8 md:p-10">
              {submittedRef ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] mb-4">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Enquiry Received · Reference {submittedRef}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0B0D12] mb-3">
                    Thank you, {name}. Your scope brief is with our India team.
                  </h3>

                  <p className="text-sm text-[#475569] leading-relaxed mb-6">
                    We have logged your brief for{' '}
                    <span className="font-medium text-[#0B0D12]">{company}</span> and
                    will reach out on{' '}
                    <span className="font-medium text-[#0B0D12]">{phone}</span> and{' '}
                    <span className="font-medium text-[#0B0D12]">{email}</span> within
                    one business day.
                  </p>

                  <div className="bg-white border border-[#E2E5EB] rounded-xl p-5 mb-6 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#64748B]">Monthly Investment Range</span>
                      <span className="font-mono font-semibold text-[#0B0D12] tabular-nums">
                        {budget}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-[#E2E5EB]">
                      <p className="text-xs text-[#64748B] mb-2">
                        Selected Services ({selectedServiceTitles.length})
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#0B0D12] font-medium">
                        {selectedServiceTitles.map((title) => (
                          <li key={title} className="flex items-center gap-2">
                            <Check
                              className="w-4 h-4 text-[#1E40AF] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-[#0B0D12] bg-white border border-[#E2E5EB] hover:border-[#0B0D12] rounded-lg transition-colors cursor-pointer"
                  >
                    Edit Brief or Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Step 1: Select Services */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <label className="block text-sm font-semibold text-[#0B0D12]">
                        Services Needed ({selectedServiceIds.length} selected)
                      </label>
                      <span className="text-xs text-[#64748B]">
                        Select all that apply
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {MARKETING_SERVICES.map((service) => {
                        const checked = selectedServiceIds.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              onToggleServiceInBrief(service.id);
                              if (errors.services) {
                                setErrors((prev) => ({ ...prev, services: undefined }));
                              }
                            }}
                            aria-pressed={checked}
                            className={`flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-medium rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                              checked
                                ? 'bg-[#0B0D12] text-white border-[#0B0D12]'
                                : 'bg-white text-[#334155] border-[#E2E5EB] hover:border-[#94A3B8]'
                            }`}
                          >
                            <span className="truncate">
                              {service.number}. {service.title}
                            </span>
                            {checked && (
                              <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {errors.services && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.services}</span>
                      </p>
                    )}
                  </div>

                  {/* Step 2: Monthly Marketing Budget (INR) */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0B0D12] mb-3">
                      Estimated Monthly Marketing Budget (INR)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {BUDGET_TIERS.map((tier) => {
                        const isSelected = budget === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => setBudget(tier)}
                            aria-pressed={isSelected}
                            className={`px-3 py-2.5 text-xs font-semibold font-mono tabular-nums rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] ${
                              isSelected
                                ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                                : 'bg-white text-[#334155] border-[#E2E5EB] hover:border-[#94A3B8]'
                            }`}
                          >
                            {tier}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-semibold text-[#0B0D12] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Rohan Verma"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0B0D12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E40AF]"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-sm font-semibold text-[#0B0D12] mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="+91 98204 00000"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0B0D12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E40AF]"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lead-email"
                        className="block text-sm font-semibold text-[#0B0D12] mb-2"
                      >
                        Work Email
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="rohan@company.in"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0B0D12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E40AF]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-company"
                        className="block text-sm font-semibold text-[#0B0D12] mb-2"
                      >
                        Company / Brand &amp; City
                      </label>
                      <input
                        id="lead-company"
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company)
                            setErrors((p) => ({ ...p, company: undefined }));
                        }}
                        placeholder="Vanaura D2C · Bengaluru"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0B0D12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E40AF]"
                      />
                      {errors.company && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.company}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-notes"
                      className="block text-sm font-semibold text-[#0B0D12] mb-2"
                    >
                      Goals, Target Cities &amp; Timeline (Optional)
                    </label>
                    <textarea
                      id="lead-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us if you need Hindi/regional video ads, a new website or landing page, or daily lead generation..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#CBD5E1] rounded-lg text-[#0B0D12] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1E40AF] resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                    >
                      Request INR Proposal &amp; Call
                    </button>
                    <span className="text-xs text-[#64748B]">
                      GST invoicing available · Response within 24 hrs
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

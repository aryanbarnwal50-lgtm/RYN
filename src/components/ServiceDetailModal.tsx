import { useEffect } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { MarketingService } from '../data/agencyData';

interface ServiceDetailModalProps {
  service: MarketingService | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleServiceInBrief: (serviceId: string) => void;
  onProceedToBrief: () => void;
}

export function ServiceDetailModal({
  service,
  isSelected,
  onClose,
  onToggleServiceInBrief,
  onProceedToBrief,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0D12]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E2E5EB] rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E5EB]">
          <div>
            <p className="text-xs font-medium text-[#64748B] mb-2">
              {service.number}. {service.categoryLabel}
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              {service.timeline}
            </p>
            <h3
              id="service-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0D12]"
            >
              {service.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service scope details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E5EB] text-[#475569] hover:text-[#0B0D12] hover:border-[#0B0D12] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <p className="text-base text-[#334155] leading-[1.65]">
            {service.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-[#E2E5EB]">
            <div>
              <p className="text-xs font-medium text-[#64748B] mb-1">
                Benchmark Outcome
              </p>
              <p className="font-mono text-sm font-semibold text-[#0B0D12] tabular-nums">
                {service.outcomeMetric}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#64748B] mb-1">
                Primary Channels
              </p>
              <p className="text-sm font-medium text-[#0B0D12]">
                {service.channels.join(' · ')}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0B0D12] mb-3">
              Included Deliverables
            </h4>
            <ul className="space-y-2.5 text-sm text-[#334155]">
              {service.deliverables.map((item) => (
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

          <div>
            <h4 className="font-display text-sm font-bold text-[#0B0D12] mb-1.5">
              Best Fit For
            </h4>
            <p className="text-sm text-[#475569] leading-relaxed">
              {service.idealFor}
            </p>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E2E5EB] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleServiceInBrief(service.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isSelected
                ? 'bg-[#0B0D12] text-white border-[#0B0D12]'
                : 'bg-[#FAFAFB] text-[#0B0D12] border-[#E2E5EB] hover:border-[#0B0D12]'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added to Project Brief</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Include in Project Brief</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isSelected) onToggleServiceInBrief(service.id);
              onProceedToBrief();
            }}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Request Proposal for This Scope
          </button>
        </div>
      </div>
    </div>
  );
}

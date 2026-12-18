import { useMemo, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon';
import type { ServiceItem } from '../data/corporateCatalog';

interface ServicesPageProps {
  services: ServiceItem[];
  onRequestQuoteForService: (serviceTitle: string) => void;
}

export function ServicesPage({ services, onRequestQuoteForService }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.Category)));
    return ['All', ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.Category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Our Services</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Integrated corporate consulting, engineering, and business automation.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Ten specialized disciplines designed to streamline governance, modernize software infrastructure, and unlock sustainable profitability.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive segmented filter tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg mb-10 w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#0B192C] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, idx) => (
              <article
                key={service.ID}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-[#0B192C]/40 transition-colors"
              >
                <div>
                  <div
                    className={`relative h-28 px-6 flex items-center justify-between overflow-hidden ${
                      idx % 3 === 0
                        ? 'bg-[#0B192C]'
                        : idx % 3 === 1
                          ? 'bg-[#112642]'
                          : 'bg-[#162F50]'
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 320 112"
                      fill="none"
                      className="absolute inset-0 w-full h-full opacity-25"
                      preserveAspectRatio="none"
                    >
                      <path
                        d={
                          idx % 2 === 0
                            ? 'M0 90 L110 20 L210 74 L320 12'
                            : 'M0 24 L120 82 L220 30 L320 88'
                        }
                        stroke="#DFB748"
                        strokeWidth="1.5"
                      />
                      <circle cx={60 + (idx * 37) % 180} cy={38 + (idx * 19) % 40} r="28" stroke="#94A3B8" strokeWidth="1" />
                      <rect x="235" y="18" width="64" height="76" stroke="#DFB748" strokeWidth="1" />
                    </svg>
                    <span className="relative text-xs font-medium text-[#DFB748] tracking-wide">
                      {service.Order}. {service.Category}
                    </span>
                    <div className="relative w-11 h-11 rounded-lg bg-white/10 border border-white/15 text-[#DFB748] flex items-center justify-center">
                      <ServiceIcon name={service.Icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-7 pb-0 space-y-3">
                    <h2 className="font-display text-xl font-bold text-[#0B192C]">{service.Title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{service.Summary}</p>
                  </div>
                </div>

                <div className="mx-7 my-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveService(service)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForService(service.Title)}
                    className="text-xs font-semibold text-[#9A7414] hover:text-[#0B192C] transition-colors cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {activeService && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#9A7414]">
                  {activeService.Order}. {activeService.Category}
                </p>
                <h2 id="service-modal-title" className="font-display text-2xl font-bold text-[#0B192C]">
                  {activeService.Title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close service details"
                onClick={() => setActiveService(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{activeService.Description}</p>

            <div className="space-y-3 pt-2 border-t border-slate-200">
              <h3 className="text-sm font-semibold text-[#0B192C]">Key Deliverables</h3>
              <ul className="space-y-2">
                {activeService.Deliverables.split('|')
                  .map((d) => d.trim())
                  .filter(Boolean)
                  .map((deliverable) => (
                    <li key={deliverable} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#9A7414] shrink-0" aria-hidden="true" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0B192C] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeService.Title;
                  setActiveService(null);
                  onRequestQuoteForService(title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer"
              >
                <span>Request Quote for {activeService.Title}</span>
                <ArrowRight className="w-4 h-4 text-[#DFB748]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

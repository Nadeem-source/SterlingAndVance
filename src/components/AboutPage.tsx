import { Award, Compass, Eye, Shield } from 'lucide-react';
import { CorporateImage } from './CorporateImage';
import { MALE_ASSET_PATHS, TEAM_MEMBERS } from '../data/corporateCatalog';
import type { PageId } from '../types/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const leadership = TEAM_MEMBERS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">About Sterling &amp; Vance</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            A decade of building resilient corporate enterprises.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Founded by former corporate directors and systems architects, Sterling &amp; Vance bridges boardroom strategy with disciplined software and operational delivery.
          </p>
        </div>
      </section>

      {/* Company Overview & Photo */}
      <section className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#9A7414]">Company Overview</p>
              <h2 className="font-display text-3xl font-bold text-[#0B192C]">
                Accountability from diagnostic memo to live production systems.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Operating across New York, London, Toronto, and Zurich, our 25+ senior consultants and engineers work alongside founders, CEOs, and CFOs to modernize finance operations, restructure multi-site workflows, and deploy scalable enterprise software.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Every advisory benchmark and pipeline metric we build is rooted in transparent, auditable numbers—often powered directly by Google Workspace and structured Google Sheets infrastructure.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200">
                <CorporateImage
                  src={MALE_ASSET_PATHS.consultingMeeting}
                  alt="Male corporate partners reviewing quarterly business plan"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl bg-white border border-slate-200 space-y-3">
              <Compass className="w-6 h-6 text-[#9A7414]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">Our Mission</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To equip mid-market and enterprise leadership teams with actionable financial strategy, resilient technology, and automated workflows that generate measurable competitive advantage.
              </p>
            </div>
            <div className="p-8 rounded-xl bg-white border border-slate-200 space-y-3">
              <Eye className="w-6 h-6 text-[#9A7414]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#0B192C]">Our Vision</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                To set the international benchmark for integrated corporate advisory—where strategy, capital allocation, and custom software engineering operate as one cohesive discipline.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0B192C]">Our Core Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Intellectual Honesty',
                  text: 'We deliver unvarnished financial and technical assessments before committing client capital.',
                },
                {
                  title: 'Measured Execution',
                  text: 'Every initiative maps to concrete KPIs, deadline owners, and verifiable operational savings.',
                },
                {
                  title: 'Engineering Rigor',
                  text: 'Security, clean architecture, and zero-downtime reliability are built into every deliverable.',
                },
                {
                  title: 'Long-Term Stewardship',
                  text: 'We transfer full operational control and documentation so client teams thrive independently.',
                },
              ].map((val) => (
                <div key={val.title} className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                  <Shield className="w-5 h-5 text-[#9A7414]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[#0B192C]">{val.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-sm font-semibold text-[#9A7414]">Company History</p>
            <h2 className="font-display text-3xl font-bold text-[#0B192C]">
              Key milestones since our founding.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                year: '2016',
                title: 'New York Founding',
                text: 'Arthur Sterling establishes the corporate turnaround and financial advisory practice.',
              },
              {
                year: '2019',
                title: 'Enterprise Systems Practice',
                text: 'David Vance joins as Partner to launch custom software engineering and IT governance.',
              },
              {
                year: '2022',
                title: 'European & APAC Expansion',
                text: 'Opened regional advisory desks in London, Zurich, and Singapore serving 100+ clients.',
              },
              {
                year: '2026',
                title: '250+ Projects Delivered',
                text: 'Surpassed 250 completed corporate engagements with dedicated business automation practice.',
              },
            ].map((item) => (
              <div key={item.year} className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                <p className="font-mono text-base font-bold text-[#9A7414] tabular-nums">{item.year}</p>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section (Male Only) */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#9A7414]">Executive Leadership</p>
              <h2 className="font-display text-3xl font-bold text-[#0B192C]">Managing Partners</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] cursor-pointer"
            >
              View Full Leadership Directory
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member) => (
              <article key={member.id} className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <div className="aspect-square overflow-hidden bg-slate-100">
                  <CorporateImage
                    src={member.image || ''}
                    alt={`${member.name} — ${member.role}`}
                    objectPosition="object-top"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs text-slate-500">
                    {member.experience} · {member.location}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#9A7414]">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-12 space-y-8">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#DFB748]">Company Achievements</p>
              <h2 className="font-display text-3xl font-bold">Recognized standards in corporate delivery.</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'ISO 27001 Aligned', desc: 'Security governance in every enterprise software audit' },
                { label: '96% Client Retention', desc: 'Multi-year advisory and engineering partnerships' },
                { label: '$48M+ Client Savings', desc: 'Cumulative operational efficiency realized (demo benchmark)' },
                { label: '18 Countries Served', desc: 'Cross-border advisory across North America, EMEA, and APAC' },
              ].map((ach) => (
                <div key={ach.label} className="p-5 rounded-xl bg-[#112642] border border-[#23436E] space-y-2">
                  <Award className="w-5 h-5 text-[#DFB748]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-white">{ach.label}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

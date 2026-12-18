import { ArrowRight, Check, ChevronRight, ShieldCheck, Layers, Target, LineChart } from 'lucide-react';
import { CorporateImage } from './CorporateImage';
import { ServiceIcon } from './ServiceIcon';
import {
  MALE_ASSET_PATHS,
  TEAM_MEMBERS,
  type BlogItem,
  type ProjectItem,
  type ServiceItem,
  type SettingItem,
  type TestimonialItem,
} from '../data/corporateCatalog';
import type { PageId } from '../types/navigation';

interface HomePageProps {
  services: ServiceItem[];
  projects: ProjectItem[];
  blogs: BlogItem[];
  testimonials: TestimonialItem[];
  settings: SettingItem[];
  onNavigate: (page: PageId) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
  onOpenBlog: (blog: BlogItem) => void;
  onOpenProject: (project: ProjectItem) => void;
}

function getSettingValue(settings: SettingItem[], key: string, fallback: string): string {
  const found = settings.find((s) => s.Key === key && s.Value);
  return found ? found.Value : fallback;
}

export function HomePage({
  services,
  projects,
  blogs,
  testimonials,
  settings,
  onNavigate,
  onSelectServiceForQuote,
  onOpenBlog,
  onOpenProject,
}: HomePageProps) {
  const stats = [
    {
      value: getSettingValue(settings, 'Years_Experience', '10+'),
      label: 'Years of Experience',
      detail: 'Advisory & Systems Delivery',
    },
    {
      value: getSettingValue(settings, 'Projects_Completed', '250+'),
      label: 'Projects Completed',
      detail: 'Enterprise & Mid-Market',
    },
    {
      value: getSettingValue(settings, 'Happy_Clients', '150+'),
      label: 'Happy Clients',
      detail: 'Long-Term Retainer Partners',
    },
    {
      value: getSettingValue(settings, 'Professional_Experts', '25+'),
      label: 'Professional Experts',
      detail: 'Senior Consultants & Engineers',
    },
  ];

  const featuredLeadership = TEAM_MEMBERS.slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold tracking-wide text-[#9A7414]">
                Corporate Advisory · Enterprise IT · Strategic Execution
              </p>
              <h1
                className="font-display font-bold text-[#0B192C] tracking-tight leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', textWrap: 'balance' }}
              >
                Building Business Success Through Innovation &amp; Excellence.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Sterling &amp; Vance delivers board-level management consulting, enterprise software engineering, financial strategy, and Google Workspace automation that turn operational complexity into measurable profit.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#112642] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 text-[#DFB748]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0B192C] bg-white border border-slate-300 hover:border-[#0B192C] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Services</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] lg:min-h-[460px] rounded-xl overflow-hidden border border-slate-200 bg-[#0B192C]">
                <CorporateImage
                  src={MALE_ASSET_PATHS.heroExecutive}
                  alt="Senior male corporate chief executive standing in modern glass boardroom"
                  priority
                  className="w-full h-full lg:h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060F1D]/90 via-[#060F1D]/45 to-transparent p-6 text-white">
                  <p className="text-sm font-medium text-[#DFB748]">New York · London · Toronto · Zurich</p>
                  <p className="mt-1 text-base font-semibold">
                    Executive guidance engineered for measurable enterprise returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS STATISTICS STRIP (Full-width row below Hero) */}
      <section aria-label="Key business benchmarks" className="bg-[#0B192C] text-white border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#DFB748] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-400">
            Representative benchmark figures shown as editable demonstration content configurable via Website_Settings.
          </p>
        </div>
      </section>

      {/* 3. COMPANY INTRODUCTION & WHY CHOOSE US */}
      <section className="py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <CorporateImage
                  src={MALE_ASSET_PATHS.consultingMeeting}
                  alt="Two male corporate executives reviewing financial strategy documents"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#9A7414]">Company Introduction · Why Choose Us</p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Disciplined strategy paired with production-grade engineering.
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Most advisory firms deliver slide decks and depart before implementation begins. Sterling &amp; Vance integrates senior financial strategists, corporate governance leads, and full-stack software engineers under one accountable engagement model.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Principal-Led Execution',
                    text: 'Every engagement is led directly by senior partners with 10+ years of operational P&L responsibility.',
                  },
                  {
                    icon: Layers,
                    title: 'Unified Tech & Finance',
                    text: 'Software, automation, and financial modeling engineered together so data stays auditable.',
                  },
                  {
                    icon: Target,
                    title: 'Fixed Milestone Governance',
                    text: 'Transparent critical-path schedules with weekly steering briefings and zero scope drift.',
                  },
                  {
                    icon: LineChart,
                    title: 'Google Workspace Native',
                    text: 'Rapid operational visibility via structured Google Sheets and Apps Script automation pipelines.',
                  },
                ].map((item) => (
                  <div key={item.title} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <item.icon className="w-5 h-5 text-[#9A7414]" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-[#0B192C]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] transition-colors cursor-pointer"
                >
                  <span>Read our full corporate overview</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE SERVICES */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#9A7414]">Our Core Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight">
                Ten specialized practices built for enterprise growth.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-white border border-slate-300 hover:border-[#0B192C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All 10 Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, index) => {
              const isWide = index === 0 || index === 3 || index === 4;
              const isMarquee = index === 0;
              return (
              <article
                key={service.ID}
                className={`group flex flex-col justify-between p-7 rounded-xl border transition-all duration-200 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                } ${
                  isMarquee
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-[#0B192C]/40'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium ${
                        index === 0 ? 'text-[#DFB748]' : 'text-slate-500'
                      }`}
                    >
                      {service.Order}. {service.Category}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        index === 0 ? 'bg-[#1B365C] text-[#DFB748]' : 'bg-slate-100 text-[#0B192C]'
                      }`}
                    >
                      <ServiceIcon name={service.Icon} className="w-5 h-5" />
                    </div>
                  </div>

                  <h3
                    className={`font-display text-xl font-bold ${
                      index === 0 ? 'text-white' : 'text-[#0B192C]'
                    }`}
                  >
                    {service.Title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${index === 0 ? 'text-slate-300' : 'text-slate-600'}`}>
                    {service.Summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-current/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                      index === 0
                        ? 'text-[#DFB748] hover:text-white'
                        : 'text-[#0B192C] hover:text-[#9A7414]'
                    }`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.Title)}
                    className={`text-xs font-medium transition-colors cursor-pointer ${
                      index === 0
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-500 hover:text-[#0B192C]'
                    }`}
                  >
                    Request Quote
                  </button>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. OUR BUSINESS PROCESS */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-sm font-semibold text-[#9A7414]">Our Business Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight">
              Four structured stages from diagnostic to measurable scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Executive Audit',
                description:
                  'Baseline financial ratios, systems architecture, and workflow bottlenecks within the first 14 days.',
              },
              {
                step: '02',
                title: 'Solution Blueprint',
                description:
                  'Define target operating models, technical architecture, KPI ownership, and fixed delivery milestones.',
              },
              {
                step: '03',
                title: 'Engineered Rollout',
                description:
                  'Deploy software, automation scripts, and governance routines in bi-weekly verified increments.',
              },
              {
                step: '04',
                title: 'Sustained Governance',
                description:
                  'Transfer documentation, train internal leadership, and monitor ROI through automated executive sheets.',
              },
            ].map((phase) => (
              <div key={phase.step} className="p-6 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3">
                <p className="font-mono text-sm font-semibold text-[#9A7414] tabular-nums">{phase.step}</p>
                <h3 className="font-display text-lg font-bold text-[#0B192C]">{phase.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS & CLIENT PROOF */}
      <section className="py-20 bg-[#0B192C] text-white border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#DFB748]">Featured Projects</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Quantified operational outcomes across global enterprises.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B192C] bg-[#DFB748] hover:bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <article
                key={project.ID}
                className="flex flex-col justify-between p-7 rounded-xl bg-[#112642] border border-[#23436E] hover:border-[#DFB748]/70 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span>{project.Industry}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.Year}</span>
                  </div>
                  <p className="font-display text-2xl font-bold text-[#DFB748] tabular-nums">{project.Metric}</p>
                  <h3 className="font-display text-lg font-semibold text-white">{project.Title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{project.Summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#23436E] flex items-center justify-between">
                  <span className="text-xs text-slate-400">{project.Client}</span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#DFB748] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MALE LEADERSHIP TEAM */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#9A7414]">Executive Leadership</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight">
                Managing partners guiding every client mandate.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] transition-colors cursor-pointer"
            >
              <span>Meet Full Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredLeadership.map((member) => (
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
                  <p className="text-xs font-medium text-slate-500">
                    {member.division} · {member.location}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#9A7414]">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-sm font-semibold text-[#9A7414]">Client Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight">
              Verified outcomes reported by executive sponsors.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((item) => (
              <blockquote
                key={item.ID}
                className="flex flex-col justify-between p-7 rounded-xl bg-white border border-slate-200 space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#9A7414] tabular-nums">{item.Outcome_Metric}</p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">“{item.Quote}”</p>
                </div>
                <footer className="pt-4 border-t border-slate-100">
                  <p className="font-display text-sm font-bold text-[#0B192C]">{item.Client_Name}</p>
                  <p className="text-xs text-slate-500">
                    {item.Role} · {item.Company}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS & INSIGHTS */}
      <section className="py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-semibold text-[#9A7414]">Latest News &amp; Insights</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] tracking-tight">
                Briefings from our strategy and systems partners.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] transition-colors cursor-pointer"
            >
              <span>All Insights</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((post) => (
              <article
                key={post.ID}
                className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 bg-white hover:border-[#0B192C]/40 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{post.Category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{post.Published_Date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.Read_Time}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B192C] leading-snug">{post.Title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.Excerpt}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 truncate max-w-[190px]">{post.Author}</span>
                  <button
                    type="button"
                    onClick={() => onOpenBlog(post)}
                    className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] transition-colors cursor-pointer shrink-0"
                  >
                    Read Brief
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-semibold text-[#DFB748]">Start an Advisory Conversation</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Ready to modernize operations and accelerate margin growth?
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-300 pt-1">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#DFB748]" aria-hidden="true" />
                  <span>Direct partner review within 1 business day</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#DFB748]" aria-hidden="true" />
                  <span>All leads synchronized to Google Sheets</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-6 py-3.5 text-sm font-semibold bg-[#C59B27] hover:bg-[#DFB748] text-[#0B192C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Request a Quote
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 text-sm font-semibold bg-[#112642] hover:bg-[#1B365C] text-white border border-[#23436E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

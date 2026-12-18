import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  AlertCircle,
  Search,
  X,
} from 'lucide-react';
import { CorporateImage } from './CorporateImage';
import {
  CAREER_OPENINGS,
  INDUSTRIES_LIST,
  TEAM_MEMBERS,
  type BlogItem,
  type ProjectItem,
} from '../data/corporateCatalog';
import type { PageId } from '../types/navigation';

export function IndustriesPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Industries We Serve</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Sector-specific expertise grounded in operational reality.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            We tailor corporate governance, ERP integrations, and financial models to the compliance and margin dynamics of six core industries.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES_LIST.map((ind) => (
            <article
              key={ind.id}
              className="flex flex-col justify-between p-7 rounded-xl border border-slate-200 bg-white hover:border-[#0B192C]/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-medium text-[#9A7414]">{ind.sectorCode}</span>
                  <Building2 className="w-5 h-5 text-[#0B192C]" aria-hidden="true" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0B192C]">{ind.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{ind.summary}</p>
                <ul className="space-y-2 pt-2">
                  {ind.focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#9A7414] shrink-0" aria-hidden="true" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
                <p className="text-xs font-medium text-slate-500">Benchmark: {ind.benchmarkOutcome}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] cursor-pointer"
                >
                  <span>Discuss Your Sector</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ProjectsPage({
  projects,
  selectedProject,
  onSelectProject,
  onNavigate,
}: {
  projects: ProjectItem[];
  selectedProject: ProjectItem | null;
  onSelectProject: (p: ProjectItem | null) => void;
  onNavigate: (page: PageId) => void;
}) {
  const [industryFilter, setIndustryFilter] = useState('All');

  const industries = useMemo(() => {
    return ['All', ...Array.from(new Set(projects.map((p) => p.Industry)))];
  }, [projects]);

  const filtered = useMemo(() => {
    if (industryFilter === 'All') return projects;
    return projects.filter((p) => p.Industry === industryFilter);
  }, [projects, industryFilter]);

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Our Projects &amp; Portfolio</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Enterprise transformations delivered with verified ROI.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Explore selected engagements across supply chain automation, FinTech modernization, and B2B digital infrastructure.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg mb-10 w-fit">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setIndustryFilter(ind)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  industryFilter === ind
                    ? 'bg-white text-[#0B192C] shadow-sm font-semibold'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((project) => (
              <article
                key={project.ID}
                className="flex flex-col justify-between p-8 rounded-xl border border-slate-200 bg-white hover:border-[#0B192C]/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{project.Industry}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.Client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.Year}</span>
                  </div>
                  <p className="font-display text-2xl font-bold text-[#9A7414] tabular-nums">{project.Metric}</p>
                  <h2 className="font-display text-2xl font-bold text-[#0B192C]">{project.Title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.Summary}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] cursor-pointer"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('quote')}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0B192C] cursor-pointer"
                  >
                    Request Similar Scope
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-slate-500">
                  {selectedProject.Client} · {selectedProject.Industry} · {selectedProject.Year}
                </p>
                <h2 id="project-modal-title" className="font-display text-2xl font-bold text-[#0B192C]">
                  {selectedProject.Title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close case study"
                onClick={() => onSelectProject(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#0B192C] text-white">
              <p className="text-xs text-slate-300">Verified Outcome</p>
              <p className="font-display text-2xl font-bold text-[#DFB748] tabular-nums">{selectedProject.Metric}</p>
            </div>

            <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
              <div>
                <h3 className="font-semibold text-[#0B192C] mb-1">Business Challenge</h3>
                <p>{selectedProject.Challenge}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0B192C] mb-1">Implemented Solution</h3>
                <p>{selectedProject.Solution}</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0B192C] mb-1">Measurable Outcome</h3>
                <p>{selectedProject.Outcome}</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0B192C] cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectProject(null);
                  onNavigate('quote');
                }}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TeamPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const executiveWithPhotos = TEAM_MEMBERS.filter((m) => Boolean(m.image));
  const specialists = TEAM_MEMBERS.filter((m) => !m.image);

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Our Team</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Senior male managing partners and principal specialists.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Our leadership team combines decades of C-suite financial stewardship, enterprise architecture, and program delivery across global hubs.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0B192C] mb-8">Managing Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {executiveWithPhotos.map((member) => (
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
                    {member.division} · {member.experience} · {member.location}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B192C]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#9A7414]">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0B192C]">Practice Directors &amp; Architects</h2>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] cursor-pointer"
            >
              Join Our Advisory Team
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specialists.map((member) => (
              <article key={member.id} className="p-7 rounded-xl border border-slate-200 bg-white space-y-4">
                <div className="w-14 h-14 rounded-xl bg-[#0B192C] text-[#DFB748] font-display text-lg font-bold flex items-center justify-center">
                  {member.initials}
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs text-slate-500">
                    {member.division} · {member.experience} · {member.location}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#9A7414]">{member.role}</p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CareersPage({ onNavigate }: { onNavigate: (page: PageId) => void }) {
  const [selectedPosition, setSelectedPosition] = useState(CAREER_OPENINGS[0].title);
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [resumeLink, setResumeLink] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error'; text: string; notConnected?: boolean } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch('/api/public/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName,
          email,
          phone,
          position: selectedPosition,
          experience,
          resumeLink,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setResult({
          type: 'error',
          text: json.error || 'Could not submit application.',
          notConnected: Boolean(json.notConnected),
        });
      } else {
        setResult({
          type: 'success',
          text: `${json.message} Reference ID: ${json.id}`,
        });
        setApplicantName('');
        setEmail('');
        setPhone('');
        setExperience('');
        setResumeLink('');
      }
    } catch {
      setResult({ type: 'error', text: 'Network error while submitting application.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Careers at Sterling &amp; Vance</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Build high-impact enterprise systems alongside senior partners.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Applications are recorded directly into our Careers Google Sheet for partner review.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Open Positions */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#0B192C]">Open Roles</h2>
            <div className="space-y-4">
              {CAREER_OPENINGS.map((job) => (
                <article
                  key={job.id}
                  className={`p-6 rounded-xl border transition-colors ${
                    selectedPosition === job.title
                      ? 'border-[#0B192C] bg-slate-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs text-slate-500">
                        {job.department} · {job.location} · {job.type}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#0B192C]">{job.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{job.summary}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#9A7414]">Experience: {job.experience}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedPosition(job.title)}
                      className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] cursor-pointer"
                    >
                      {selectedPosition === job.title ? 'Selected in Form' : 'Apply for Role'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0B192C]">Submit Application</h2>
                <p className="text-sm text-slate-600 mt-1">Saves directly to Google Sheets Careers tab.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="career-position" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Target Position
                  </label>
                  <select
                    id="career-position"
                    value={selectedPosition}
                    onChange={(e) => setSelectedPosition(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  >
                    {CAREER_OPENINGS.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="career-name" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Applicant Full Name *
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Daniel Harrison"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="career-email" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="daniel@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                    />
                  </div>
                  <div>
                    <label htmlFor="career-phone" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="career-exp" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Years of Relevant Experience
                  </label>
                  <input
                    id="career-exp"
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 6 years in enterprise advisory"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div>
                  <label htmlFor="career-resume" className="block text-sm font-medium text-[#0B192C] mb-1.5">
                    Resume / LinkedIn / Portfolio URL
                  </label>
                  <input
                    id="career-resume"
                    type="url"
                    value={resumeLink}
                    onChange={(e) => setResumeLink(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              {result && (
                <div
                  className={`flex items-start gap-2.5 p-3.5 rounded-lg border text-sm ${
                    result.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-amber-50 border-amber-200 text-amber-900'
                  }`}
                >
                  {result.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p>{result.text}</p>
                    {result.notConnected && (
                      <button
                        type="button"
                        onClick={() => onNavigate('setup')}
                        className="mt-1.5 text-xs font-semibold underline text-[#0B192C] cursor-pointer"
                      >
                        Go to Google Sheets Setup Guide
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting Application...' : 'Submit Career Application'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export function BlogPage({
  blogs,
  activeBlog,
  onOpenBlog,
}: {
  blogs: BlogItem[];
  activeBlog: BlogItem | null;
  onOpenBlog: (b: BlogItem | null) => void;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => ['All', ...Array.from(new Set(blogs.map((b) => b.Category)))], [blogs]);

  const filtered = useMemo(() => {
    return blogs.filter((b) => {
      const matchesCat = category === 'All' || b.Category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q || b.Title.toLowerCase().includes(q) || b.Excerpt.toLowerCase().includes(q) || b.Author.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [blogs, category, query]);

  return (
    <div className="bg-white">
      <section className="bg-[#0B192C] text-white py-16 sm:py-20 border-b border-[#1B365C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-[#DFB748]">Blog &amp; News</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl">
            Corporate research, financial briefs, and automation notes.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Insights authored by our managing partners and principal systems architects.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-lg w-fit">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === cat ? 'bg-white text-[#0B192C] shadow-sm font-semibold' : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search insights..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0B192C]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="p-12 text-center border border-slate-200 rounded-xl text-slate-500">
              No articles match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <article
                  key={post.ID}
                  className="flex flex-col justify-between p-7 rounded-xl border border-slate-200 bg-white hover:border-[#0B192C]/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{post.Category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{post.Published_Date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.Read_Time}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B192C] leading-snug">{post.Title}</h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{post.Excerpt}</p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500 truncate">{post.Author}</span>
                    <button
                      type="button"
                      onClick={() => onOpenBlog(post)}
                      className="text-sm font-semibold text-[#0B192C] hover:text-[#9A7414] shrink-0 cursor-pointer"
                    >
                      Read Article
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeBlog && (
        <div
          className="fixed inset-0 z-50 bg-[#060F1D]/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 sm:p-8 shadow-xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500">
                  {activeBlog.Category} · {activeBlog.Published_Date} · {activeBlog.Read_Time}
                </p>
                <h2 id="blog-modal-title" className="font-display text-2xl font-bold text-[#0B192C]">
                  {activeBlog.Title}
                </h2>
                <p className="text-sm font-medium text-[#9A7414]">{activeBlog.Author}</p>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => onOpenBlog(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0B192C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {activeBlog.Content}
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => onOpenBlog(null)}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0B192C] hover:bg-[#112642] text-white rounded-lg cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

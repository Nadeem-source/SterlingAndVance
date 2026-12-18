/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { Footer } from './components/Footer';
import { ContactPage, QuotePage } from './components/FormsPages';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ServicesPage } from './components/ServicesPage';
import { SetupGuidePage } from './components/SetupGuidePage';
import { BlogPage, CareersPage, IndustriesPage, ProjectsPage, TeamPage } from './components/SubPages';
import {
  DEFAULT_BLOGS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TESTIMONIALS,
  type BlogItem,
  type ProjectItem,
  type ServiceItem,
  type SettingItem,
  type TestimonialItem,
} from './data/corporateCatalog';
import { PAGE_METADATA, type PageId } from './types/navigation';

const VALID_PAGES = new Set<PageId>(Object.keys(PAGE_METADATA) as PageId[]);

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() as PageId;
  return VALID_PAGES.has(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());
  const [adminToken, setAdminToken] = useState<string | null>(null);

  // Public content (starts with editable demo catalog; replaced by Google Sheets when connected)
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [blogs, setBlogs] = useState<BlogItem[]>(DEFAULT_BLOGS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [settings, setSettings] = useState<SettingItem[]>(DEFAULT_SETTINGS);

  // Cross-page navigation context
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeBlog, setActiveBlog] = useState<BlogItem | null>(null);

  const loadPublicContent = useCallback(async () => {
    try {
      const res = await fetch('/api/public/content');
      if (!res.ok) return;
      const json = await res.json();
      if (json.ok && json.data) {
        if (Array.isArray(json.data.services) && json.data.services.length > 0) {
          setServices(json.data.services);
        }
        if (Array.isArray(json.data.projects) && json.data.projects.length > 0) {
          setProjects(json.data.projects);
        }
        if (Array.isArray(json.data.blogs) && json.data.blogs.length > 0) {
          setBlogs(json.data.blogs);
        }
        if (Array.isArray(json.data.testimonials) && json.data.testimonials.length > 0) {
          setTestimonials(json.data.testimonials);
        }
        if (Array.isArray(json.data.settings) && json.data.settings.length > 0) {
          setSettings(json.data.settings);
        }
      }
    } catch {
      // Keep default editable demo catalog if fetch fails
    }
  }, []);

  useEffect(() => {
    void loadPublicContent();
  }, [loadPublicContent]);

  useEffect(() => {
    const onRouteChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;
    const setMetaTag = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMetaTag('meta[name="description"]', meta.description);
    setMetaTag('meta[property="og:title"]', meta.title);
    setMetaTag('meta[property="og:description"]', meta.description);
  }, [currentPage]);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigate('quote');
    },
    [navigate]
  );

  const handleOpenBlog = useCallback(
    (blog: BlogItem) => {
      setActiveBlog(blog);
      navigate('blog');
    },
    [navigate]
  );

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(project);
      navigate('projects');
    },
    [navigate]
  );

  const corporateEmail = useMemo(() => {
    return settings.find((s) => s.Key === 'Corporate_Email' && s.Value)?.Value || 'advisory@sterlingvance.example';
  }, [settings]);

  const corporatePhone = useMemo(() => {
    return settings.find((s) => s.Key === 'Corporate_Phone' && s.Value)?.Value || '+1 (212) 555-0194';
  }, [settings]);

  const isAuthenticatedAdminView = currentPage === 'admin' && Boolean(adminToken);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {!isAuthenticatedAdminView && <Navbar currentPage={currentPage} onNavigate={navigate} />}

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            services={services}
            projects={projects}
            blogs={blogs}
            testimonials={testimonials}
            settings={settings}
            onNavigate={navigate}
            onSelectServiceForQuote={handleSelectServiceForQuote}
            onOpenBlog={handleOpenBlog}
            onOpenProject={handleOpenProject}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'services' && (
          <ServicesPage services={services} onRequestQuoteForService={handleSelectServiceForQuote} />
        )}
        {currentPage === 'industries' && <IndustriesPage onNavigate={navigate} />}
        {currentPage === 'projects' && (
          <ProjectsPage
            projects={projects}
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'team' && <TeamPage onNavigate={navigate} />}
        {currentPage === 'careers' && <CareersPage onNavigate={navigate} />}
        {currentPage === 'blog' && (
          <BlogPage blogs={blogs} activeBlog={activeBlog} onOpenBlog={setActiveBlog} />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            corporateEmail={corporateEmail}
            corporatePhone={corporatePhone}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'quote' && (
          <QuotePage
            services={services}
            preselectedService={preselectedService}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'setup' && <SetupGuidePage onNavigate={navigate} />}
        {currentPage === 'admin' && (
          <AdminDashboardPage
            token={adminToken}
            onTokenChange={setAdminToken}
            onNavigate={navigate}
            onContentUpdated={() => void loadPublicContent()}
          />
        )}
      </main>

      {!isAuthenticatedAdminView && (
        <Footer
          onNavigate={navigate}
          corporateEmail={corporateEmail}
          corporatePhone={corporatePhone}
        />
      )}
    </div>
  );
}

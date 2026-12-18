export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'projects'
  | 'team'
  | 'careers'
  | 'blog'
  | 'contact'
  | 'quote'
  | 'admin'
  | 'setup';

export interface PageMeta {
  id: PageId;
  label: string;
  title: string;
  description: string;
}

export const PAGE_METADATA: Record<PageId, PageMeta> = {
  home: {
    id: 'home',
    label: 'Home',
    title: 'Sterling & Vance | Building Business Success Through Innovation & Excellence',
    description:
      'International corporate consulting, enterprise IT solutions, software engineering, and financial advisory backed by Google Sheets operations.',
  },
  about: {
    id: 'about',
    label: 'About Us',
    title: 'About Us | Sterling & Vance Corporate Advisory',
    description:
      'Learn about our corporate mission, vision, values, male executive leadership team, and decade of enterprise transformation milestones.',
  },
  services: {
    id: 'services',
    label: 'Our Services',
    title: 'Our Services | Sterling & Vance',
    description:
      'Explore 10 core enterprise disciplines including business consulting, IT solutions, software development, automation, and strategic planning.',
  },
  industries: {
    id: 'industries',
    label: 'Industries We Serve',
    title: 'Industries We Serve | Sterling & Vance',
    description:
      'Sector-specific corporate advisory and technology architecture for financial services, manufacturing, logistics, healthcare, and SaaS.',
  },
  projects: {
    id: 'projects',
    label: 'Our Projects',
    title: 'Projects & Portfolio | Sterling & Vance',
    description:
      'Explore quantified client case studies in ERP modernization, business automation, and revenue infrastructure.',
  },
  team: {
    id: 'team',
    label: 'Our Team',
    title: 'Executive Leadership & Team | Sterling & Vance',
    description:
      'Meet our managing partners, strategy directors, and enterprise systems architects.',
  },
  careers: {
    id: 'careers',
    label: 'Careers',
    title: 'Careers | Sterling & Vance',
    description:
      'Apply to join Sterling & Vance across management advisory, enterprise engineering, and Google Apps Script automation.',
  },
  blog: {
    id: 'blog',
    label: 'Blog & News',
    title: 'Insights & News | Sterling & Vance',
    description:
      'Executive briefings on capital allocation, PMO governance, and enterprise Google Workspace automation.',
  },
  contact: {
    id: 'contact',
    label: 'Contact Us',
    title: 'Contact Us | Sterling & Vance',
    description:
      'Reach our corporate advisory partners directly. Submissions record in real time to our Google Sheets database.',
  },
  quote: {
    id: 'quote',
    label: 'Get a Quote',
    title: 'Request a Project Quotation | Sterling & Vance',
    description:
      'Submit your corporate project scope, timeline, and budget requirements for an executive proposal.',
  },
  admin: {
    id: 'admin',
    label: 'Admin Dashboard',
    title: 'Admin Console | Sterling & Vance',
    description:
      'Protected management console for Google Sheets leads, quotations, services, projects, blogs, and Apps Script configuration.',
  },
  setup: {
    id: 'setup',
    label: 'Google Sheets Setup',
    title: 'Google Sheets & Apps Script Setup Guide | Sterling & Vance',
    description:
      'Step-by-step instructions and complete Code.gs backend script for connecting your Google Spreadsheet.',
  },
};

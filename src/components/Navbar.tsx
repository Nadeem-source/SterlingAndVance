import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { PageId } from '../types/navigation';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const SECONDARY_LINKS: { id: PageId; label: string }[] = [
  { id: 'industries', label: 'Industries We Serve' },
  { id: 'team', label: 'Our Team' },
  { id: 'careers', label: 'Careers' },
  { id: 'blog', label: 'Blog & News' },
  { id: 'setup', label: 'Google Sheets Setup' },
  { id: 'admin', label: 'Admin Dashboard' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const isSecondaryActive = SECONDARY_LINKS.some((item) => item.id === currentPage);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-lg sm:text-xl font-bold tracking-tight text-[#0B192C] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27]"
        >
          Sterling &amp; Vance
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <button
            type="button"
            onClick={() => handleNav('about')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentPage === 'about'
                ? 'text-[#0B192C] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNav('services')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentPage === 'services'
                ? 'text-[#0B192C] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNav('projects')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentPage === 'projects'
                ? 'text-[#0B192C] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            Projects
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                isSecondaryActive
                  ? 'text-[#0B192C] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8'
                  : 'text-slate-600 hover:text-[#0B192C]'
              }`}
            >
              <span>Company</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 mt-3 w-56 bg-white border border-slate-200 rounded-lg shadow-lg py-2 z-50">
                {SECONDARY_LINKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                      currentPage === item.id
                        ? 'bg-slate-50 text-[#0B192C] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B192C]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentPage === 'contact'
                ? 'text-[#0B192C] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('quote')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0B192C] hover:bg-[#112642] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B27]"
          >
            Get a Quote
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B192C] hover:bg-slate-50 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 gap-1">
            {(
              [
                ['home', 'Home'],
                ['about', 'About Us'],
                ['services', 'Our Services'],
                ['industries', 'Industries We Serve'],
                ['projects', 'Our Projects'],
                ['team', 'Our Team'],
                ['careers', 'Careers'],
                ['blog', 'Blog & News'],
                ['contact', 'Contact Us'],
                ['quote', 'Get a Quote'],
                ['setup', 'Google Sheets Setup'],
                ['admin', 'Admin Dashboard'],
              ] as [PageId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium min-h-[44px] transition-colors cursor-pointer ${
                  currentPage === id
                    ? 'bg-[#0B192C] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

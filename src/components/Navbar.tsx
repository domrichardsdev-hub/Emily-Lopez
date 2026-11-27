import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  Language,
  PageView,
  TestingService,
  CORPORATE_SOLUTIONS,
  INDUSTRIES,
  UI_COPY,
} from '../data/clearpointData';

interface NavbarProps {
  lang: Language;
  activeView: PageView;
  services: TestingService[];
  onNavigate: (view: PageView) => void;
  onSelectService: (serviceId: string) => void;
  onOpenBooking: (mode?: 'standard' | 'mobile247') => void;
  onOpenQuote: () => void;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  activeView,
  services,
  onNavigate,
  onSelectService,
  onOpenBooking,
  onOpenQuote,
  onToggleLang,
}) => {
  const [openMenu, setOpenMenu] = useState<'services' | 'corporate' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const copy = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (view: PageView) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200/80 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left focus-visible:outline-2 focus-visible:outline-blue-700 focus-visible:outline-offset-4 rounded cursor-pointer shrink-0"
          aria-label="ClearPoint Home"
        >
          <BrandMark variant="dark" />
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-zinc-800" aria-label="Main Navigation">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('services')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer ${
                activeView === 'services' ? 'text-blue-700' : ''
              }`}
              aria-expanded={openMenu === 'services'}
            >
              <span>{copy.nav.services}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-[480px] z-50">
                <div className="bg-white border border-zinc-200 rounded-xl shadow-2xl p-5 grid grid-cols-1 gap-1">
                  <div className="pb-2.5 mb-2 border-b border-zinc-100 flex items-center justify-between">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-zinc-500">
                      {lang === 'en' ? 'Testing & Screening Divisions' : 'Divisiones de Pruebas'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNavClick('services')}
                      className="text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'View All 7 Services' : 'Ver los 7 Servicios'}
                    </button>
                  </div>
                  {services.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectService(svc.id);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-blue-50/70 transition-colors flex items-center justify-between group cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-semibold text-zinc-950 group-hover:text-blue-700">
                          {svc.code}. {svc.title[lang]}
                        </p>
                        <p className="text-xs text-zinc-500 line-clamp-1">{svc.deliveryMode[lang]}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Corporate Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('corporate')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'corporate' ? null : 'corporate')}
              className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer ${
                activeView === 'corporate' || activeView === 'industries' ? 'text-blue-700' : ''
              }`}
              aria-expanded={openMenu === 'corporate'}
            >
              <span>{copy.nav.corporate}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === 'corporate' && (
              <div className="absolute left-0 top-full pt-2 w-[560px] z-50">
                <div className="bg-white border border-zinc-200 rounded-xl shadow-2xl p-5 grid grid-cols-2 gap-6">
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-zinc-500 pb-2 mb-2 border-b border-zinc-100">
                      {lang === 'en' ? 'Employer Solutions' : 'Soluciones Corporativas'}
                    </p>
                    <div className="space-y-1">
                      {CORPORATE_SOLUTIONS.map((sol) => (
                        <button
                          key={sol.id}
                          type="button"
                          onClick={() => {
                            if (sol.id === 'corporate-quote') {
                              setOpenMenu(null);
                              onOpenQuote();
                            } else {
                              handleNavClick('corporate');
                            }
                          }}
                          className="w-full text-left px-2.5 py-1.5 rounded-md text-xs font-semibold text-zinc-800 hover:text-blue-700 hover:bg-blue-50/70 transition-colors block cursor-pointer"
                        >
                          {sol.title[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-zinc-500 pb-2 mb-2 border-b border-zinc-100">
                      {lang === 'en' ? 'Industries Served' : 'Industrias'}
                    </p>
                    <div className="space-y-1">
                      {INDUSTRIES.slice(0, 6).map((ind) => (
                        <button
                          key={ind.id}
                          type="button"
                          onClick={() => handleNavClick('industries')}
                          className="w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium text-zinc-700 hover:text-blue-700 hover:bg-blue-50/70 transition-colors block cursor-pointer"
                        >
                          {ind.name[lang]}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleNavClick('industries')}
                        className="w-full text-left px-2.5 pt-2 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
                      >
                        {lang === 'en' ? 'All 9 Industries →' : 'Las 9 Industrias →'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('pricing')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer ${
              activeView === 'pricing' ? 'text-blue-700' : ''
            }`}
          >
            {copy.nav.pricing}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('mobile')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer ${
              activeView === 'mobile' ? 'text-blue-700' : ''
            }`}
          >
            {copy.nav.mobile}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('portal')}
            className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-blue-700 cursor-pointer ${
              activeView === 'portal' ? 'text-blue-700' : ''
            }`}
          >
            {copy.nav.portal}
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('standard')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold tracking-wide text-white bg-blue-700 hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{copy.nav.bookNow}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-zinc-950 border border-zinc-200 hover:bg-zinc-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-zinc-200 px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['home', lang === 'en' ? 'Home' : 'Inicio'],
                ['about', lang === 'en' ? 'About ClearPoint' : 'Nosotros'],
                ['services', copy.nav.services],
                ['corporate', copy.nav.corporate],
                ['industries', lang === 'en' ? 'Industries' : 'Industrias'],
                ['pricing', copy.nav.pricing],
                ['mobile', copy.nav.mobile],
                ['portal', copy.nav.portal],
                ['contact', lang === 'en' ? 'Contact Us' : 'Contacto'],
              ] as [PageView, string][]
            ).map(([view, label]) => (
              <button
                key={view}
                type="button"
                onClick={() => handleNavClick(view)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-semibold border transition-colors ${
                  activeView === view
                    ? 'border-blue-700 text-blue-700 bg-blue-50/50'
                    : 'border-zinc-200 text-zinc-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('standard');
              }}
              className="flex-1 px-4 py-3 rounded-lg text-xs font-bold text-white bg-blue-700 text-center"
            >
              {copy.nav.bookNow}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking('mobile247');
              }}
              className="flex-1 px-4 py-3 rounded-lg text-xs font-bold text-white bg-zinc-950 text-center"
            >
              {lang === 'en' ? '24/7 Mobile' : 'Móvil 24/7'}
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="px-4 py-3 rounded-lg text-xs font-bold border border-zinc-300 text-zinc-900"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

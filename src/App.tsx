import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  ShoppingBag,
  ArrowRight,
  Check,
  MapPin,
  Clock,
  ShieldCheck,
  Building2,
  ChevronDown,
  Globe,
  FileCheck2,
  Truck,
  Microscope,
  Fingerprint,
  Dna,
  ClipboardCheck,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import {
  Language,
  PageView,
  TestingService,
  PricingPackage,
  ScreeningOrder,
  MobileDispatchRequest,
  INITIAL_SERVICES,
  INITIAL_PRICING,
  INITIAL_ORDERS,
  INITIAL_MOBILE_DISPATCHES,
  CORPORATE_SOLUTIONS,
  INDUSTRIES,
  OMAHA_SERVICE_AREAS,
  FAQS,
  GENERATED_IMAGES,
  UI_COPY,
} from './data/clearpointData';
import { BrandMark, SafeImage } from './components/BrandMark';
import { Navbar } from './components/Navbar';
import { BookingModal } from './components/BookingModal';
import { QuoteModal } from './components/QuoteModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ClientPortalView } from './components/ClientPortalView';
import { PolicyModal, PolicyKey } from './components/PolicyModal';

const STORAGE_KEY = 'clearpoint_app_state_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeView, setActiveView] = useState<PageView>('home');
  const [serviceFilter, setServiceFilter] = useState<'all' | TestingService['category']>('all');
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(INDUSTRIES[0].id);
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [quickServiceId, setQuickServiceId] = useState<string>(INITIAL_SERVICES[0].id);

  // Editable CMS & Portal state persisted to localStorage
  const [services, setServices] = useState<TestingService[]>(INITIAL_SERVICES);
  const [packages, setPackages] = useState<PricingPackage[]>(INITIAL_PRICING);
  const [orders, setOrders] = useState<ScreeningOrder[]>(INITIAL_ORDERS);
  const [dispatches, setDispatches] = useState<MobileDispatchRequest[]>(INITIAL_MOBILE_DISPATCHES);
  const [cart, setCart] = useState<CartItem[]>([]);

  // Modals & Drawers
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<'standard' | 'mobile247'>('standard');
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  // Inline Homepage Appointment Form state (Laborax Appointment Band)
  const [inlineName, setInlineName] = useState('');
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineServiceId, setInlineServiceId] = useState(INITIAL_SERVICES[0].id);
  const [inlineMode, setInlineMode] = useState<'In-Clinic' | 'Mobile 24/7'>('Mobile 24/7');
  const [inlineDate, setInlineDate] = useState('2026-11-28');
  const [inlineAddress, setInlineAddress] = useState('Omaha, NE');
  const [inlineBookedRef, setInlineBookedRef] = useState<string | null>(null);

  // Contact Form & Newsletter state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Hydrate persisted state once
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.services)) setServices(parsed.services);
        if (Array.isArray(parsed.packages)) setPackages(parsed.packages);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.dispatches)) setDispatches(parsed.dispatches);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ services, packages, orders, dispatches })
      );
    } catch {
      // ignore storage errors
    }
  }, [services, packages, orders, dispatches]);

  const copy = UI_COPY[lang];
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const openBookingModal = (mode: 'standard' | 'mobile247' = 'standard', svcId?: string) => {
    setBookingMode(mode);
    setBookingServiceId(svcId);
    setBookingOpen(true);
  };

  const handleNavigate = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (svcId: string) => {
    setExpandedServiceId(svcId);
    setActiveView('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (id: string, name: string, price: number, billing: 'one-time' | 'monthly') => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id, name, price, billing, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleInlineBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inlineName.trim() || !inlineEmail.includes('@') || !inlinePhone.trim()) return;
    const svc = services.find((s) => s.id === inlineServiceId) || services[0];
    const orderId = `CP-2026-${Math.floor(4300 + Math.random() * 5000)}`;
    const isMobile = inlineMode === 'Mobile 24/7';
    const newOrder: ScreeningOrder = {
      id: orderId,
      donorOrEmployee: inlineName.trim(),
      company: 'Direct Online Booking',
      serviceName: svc.title[lang],
      mode: inlineMode,
      scheduledAt: `${inlineDate} · Priority Window`,
      location: inlineAddress.trim() || 'Omaha, NE',
      status: 'Scheduled',
      amount: svc.price + (isMobile ? 45 : 0),
      paymentStatus: 'Invoiced',
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (isMobile) {
      setDispatches((prev) => [
        {
          id: `DSP-${Math.floor(920 + Math.random() * 70)}`,
          requesterName: inlineName.trim(),
          organization: 'Online Dispatch Request',
          phone: inlinePhone.trim(),
          address: inlineAddress.trim() || 'Omaha, NE',
          urgency: 'Same-Day Mobile',
          serviceType: svc.title.en,
          requestedTime: inlineDate,
          status: 'New Request',
        },
        ...prev,
      ]);
    }
    setInlineBookedRef(orderId);
  };

  const getServiceIcon = (svcId: string) => {
    switch (svcId) {
      case 'dot-drug-alcohol':
      case 'non-dot-drug-alcohol':
      case 'rapid-drug-testing':
        return Microscope;
      case 'dna-paternity-testing':
        return Dna;
      case 'fingerprinting-services':
        return Fingerprint;
      default:
        return ClipboardCheck;
    }
  };

  const filteredServices =
    serviceFilter === 'all' ? services : services.filter((s) => s.category === serviceFilter);

  const activeIndustry =
    INDUSTRIES.find((ind) => ind.id === selectedIndustryId) || INDUSTRIES[0];

  const expandedService = services.find((s) => s.id === expandedServiceId) || null;
  const quickService = services.find((s) => s.id === quickServiceId) || services[0];

  const showHomeSections = activeView === 'home';

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-950">
      {/* Strict 3-Zone Header Contract */}
      <Navbar
        lang={lang}
        activeView={activeView}
        services={services}
        onNavigate={handleNavigate}
        onSelectService={handleSelectService}
        onOpenBooking={(mode) => openBookingModal(mode)}
        onOpenQuote={() => setQuoteOpen(true)}
        onToggleLang={() => setLang(lang === 'en' ? 'es' : 'en')}
      />

      {/* Thin Utility Bar Below Header */}
      <div className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-4 text-zinc-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              Omaha, Nebraska & Surrounding Communities
            </span>
            <span className="hidden sm:inline text-zinc-600" aria-hidden="true">
              /
            </span>
            <a
              href="tel:+14025550190"
              className="inline-flex items-center gap-1.5 hover:text-blue-400 transition-colors font-mono-tabular"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>24/7 Mobile Dispatch: (402) 555-0190</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('portal')}
              className="font-semibold text-zinc-200 hover:text-blue-400 transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Client Login' : 'Acceso Cliente'}
            </button>
            <span className="text-zinc-700" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="inline-flex items-center gap-1 font-semibold text-zinc-200 hover:text-blue-400 transition-colors cursor-pointer"
              aria-label="Toggle English or Spanish language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span>{lang === 'en' ? 'Español' : 'English'}</span>
            </button>
            <span className="text-zinc-700" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 font-bold text-white hover:text-blue-400 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-blue-400" />
              <span>
                {lang === 'en' ? 'Order' : 'Orden'} ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* CLIENT PORTAL & ADMIN CMS VIEW */}
        {activeView === 'portal' && (
          <ClientPortalView
            lang={lang}
            services={services}
            packages={packages}
            orders={orders}
            dispatches={dispatches}
            onAddOrder={(newOrder) => setOrders((prev) => [newOrder, ...prev])}
            onUpdateOrderStatus={(id, status, summary) =>
              setOrders((prev) =>
                prev.map((o) =>
                  o.id === id ? { ...o, status, reportSummary: summary || o.reportSummary } : o
                )
              )
            }
            onUpdateDispatchStatus={(id, status) =>
              setDispatches((prev) =>
                prev.map((d) => (d.id === id ? { ...d, status } : d))
              )
            }
            onUpdateServicePrice={(id, price) =>
              setServices((prev) => prev.map((s) => (s.id === id ? { ...s, price } : s)))
            }
            onUpdatePackagePrice={(id, price) =>
              setPackages((prev) => prev.map((p) => (p.id === id ? { ...p, price } : p)))
            }
          />
        )}

        {/* LABORAX-STYLE FULL-BLEED CINEMATIC HERO + OVERLAPPING 4-CARD FEATURE STRIP */}
        {showHomeSections && (
          <section className="relative bg-zinc-50 pb-12">
            {/* Cinematic Full-Bleed Dark-Blue Hero Banner */}
            <div className="relative overflow-hidden bg-zinc-950 min-h-[540px] lg:min-h-[600px] flex items-center">
              <div className="absolute inset-0">
                <SafeImage
                  src={GENERATED_IMAGES.heroLab}
                  alt="ClearPoint clinical testing and diagnostic laboratory facility"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="ClearPoint Clinical Facility"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/80 to-blue-950/45" />
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  {/* Left Hero Copy */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-7 space-y-6 text-white"
                  >
                    <p className="text-xs font-bold tracking-wider uppercase text-blue-400">
                      {copy.hero.kicker}
                    </p>

                    <h1
                      className="font-display font-extrabold text-white tracking-tight leading-[1.08]"
                      style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)', textWrap: 'balance' }}
                    >
                      {copy.hero.headline}
                    </h1>

                    <p className="text-base text-zinc-200 leading-relaxed max-w-2xl">
                      {copy.hero.subheadline}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openBookingModal('standard')}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{copy.hero.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => openBookingModal('mobile247')}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-xs font-bold text-zinc-950 bg-white hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{copy.hero.secondaryCta}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setQuoteOpen(true)}
                        className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-xs font-bold text-white border border-white/30 hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{copy.hero.quoteCta}</span>
                      </button>
                    </div>
                  </motion.div>

                  {/* Right Hero Floating Test Selector Card (Laborax Hero Utility Widget) */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5"
                  >
                    <div className="bg-white text-zinc-950 rounded-2xl p-6 sm:p-7 shadow-2xl border border-zinc-200 space-y-5">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                        <div>
                          <p className="text-xs font-bold text-blue-700">
                            {lang === 'en' ? 'Quick Test & Dispatch Lookup' : 'Búsqueda Rápida de Prueba'}
                          </p>
                          <h2 className="font-display text-lg font-bold text-zinc-950 mt-0.5">
                            {lang === 'en' ? 'Order or Schedule Instantly' : 'Ordene o Programe Ahora'}
                          </h2>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                          <Microscope className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-zinc-700">
                          {lang === 'en' ? 'Select Screening Division' : 'Seleccione el Servicio'}
                        </label>
                        <select
                          value={quickServiceId}
                          onChange={(e) => setQuickServiceId(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                        >
                          {services.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.code}. {s.title[lang]} — ${s.price}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="bg-zinc-50 rounded-xl p-4 border border-zinc-200/80 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">
                            {lang === 'en' ? 'Delivery Mode' : 'Modalidad'}
                          </span>
                          <span className="font-bold text-zinc-950">
                            {quickService.deliveryMode[lang]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-zinc-500">
                            {lang === 'en' ? 'Turnaround Time' : 'Tiempo de Entrega'}
                          </span>
                          <span className="font-bold text-blue-700">
                            {quickService.turnaround[lang]}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-zinc-200">
                          <span className="text-zinc-600 font-semibold">
                            {lang === 'en' ? 'Standard Rate' : 'Tarifa Base'}
                          </span>
                          <span className="font-mono-tabular text-base font-extrabold text-zinc-950">
                            ${quickService.price}.00
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => openBookingModal('standard', quickService.id)}
                          className="py-3 px-4 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white transition-colors cursor-pointer"
                        >
                          {lang === 'en' ? 'Schedule Visit' : 'Agendar Cita'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(
                              quickService.id,
                              quickService.title[lang],
                              quickService.price,
                              'one-time'
                            )
                          }
                          className="py-3 px-4 rounded-lg text-xs font-bold bg-zinc-950 hover:bg-zinc-800 text-white transition-colors cursor-pointer"
                        >
                          {lang === 'en' ? 'Order Online' : 'Ordenar'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Overlapping 4-Column Operational Feature Cards (Signature Laborax Hero Edge) */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {copy.trustStrip.map((item, idx) => {
                  const Icons = [Truck, ShieldCheck, Clock, FileCheck2];
                  const Icon = Icons[idx % Icons.length];
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-xl border border-zinc-200 shadow-lg p-5 flex items-start gap-4 hover:border-blue-700 transition-colors"
                    >
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-500">{item.label}</p>
                        <p className="font-display text-base font-bold text-zinc-950 mt-0.5">
                          {item.value}
                        </p>
                        <p className="text-xs text-zinc-600 mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ABOUT CLEARPOINT (Laborax Overlapping Two-Column Facility Collage) */}
        {(showHomeSections || activeView === 'about') && (
          <section className="py-16 lg:py-22 bg-white border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Overlapping Image Composition */}
                <div className="lg:col-span-6 relative">
                  <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-md bg-zinc-950 aspect-[16/11]">
                    <SafeImage
                      src={GENERATED_IMAGES.omahaFacility}
                      alt="ClearPoint corporate diagnostic reception and screening suite"
                      className="w-full h-full object-cover"
                      fallbackTitle="ClearPoint Omaha Headquarters"
                    />
                  </div>
                  <div className="hidden sm:block absolute -bottom-6 -right-4 w-56 rounded-xl overflow-hidden border-4 border-white shadow-xl bg-zinc-950 aspect-[4/3]">
                    <SafeImage
                      src={GENERATED_IMAGES.dnaLab}
                      alt="ClearPoint specimen handling and DNA collection"
                      className="w-full h-full object-cover"
                      fallbackTitle="ClearPoint Lab Specimen"
                    />
                  </div>
                </div>

                {/* Right Editorial Content */}
                <div className="lg:col-span-6 space-y-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'About ClearPoint' : 'Sobre ClearPoint'}
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {lang === 'en'
                      ? 'Built for Corporate, Healthcare & Government Screening Reliability.'
                      : 'Diseñado para la Confiabilidad Corporativa, Médica y Gubernamental.'}
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                    {lang === 'en'
                      ? 'ClearPoint Lab Testing & Screening Services, LLC is a dedicated mobile and on-site testing organization serving Omaha, Nebraska, and surrounding communities. We partner with transportation fleets, staffing firms, healthcare facilities, courts, and government agencies to execute compliant drug and alcohol testing, DNA collection, fingerprinting, and workforce background checks.'
                      : 'ClearPoint Lab Testing & Screening Services, LLC es una empresa especializada en pruebas móviles y en sitio en Omaha, Nebraska y comunidades cercanas.'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {[
                      {
                        title: lang === 'en' ? '24/7 Mobile & On-Site Fleet' : 'Unidad Móvil 24/7',
                        desc: lang === 'en'
                          ? 'Direct specimen collection at your terminal, office, jobsite, or private residence.'
                          : 'Recolección directa en su terminal, oficina, obra o domicilio.',
                      },
                      {
                        title: lang === 'en' ? 'Strict Confidentiality' : 'Confidencialidad Estricta',
                        desc: lang === 'en'
                          ? 'Encrypted client portal with role-based permissions and auditable access logs.'
                          : 'Portal cifrado con permisos por rol y trazabilidad completa.',
                      },
                      {
                        title: lang === 'en' ? 'Scalable Contracting' : 'Contratos Escalables',
                        desc: lang === 'en'
                          ? 'Structured for single appointments, corporate accounts, and state or federal contracts.'
                          : 'Estructurado para citas individuales, cuentas corporativas y contratos gubernamentales.',
                      },
                      {
                        title: lang === 'en' ? 'Integrated E-Commerce' : 'Comercio Integrado',
                        desc: lang === 'en'
                          ? 'Online booking, test package ordering, Stripe & ACH billing, and recurring plans.'
                          : 'Citas en línea, paquetes, facturación Stripe/ACH y planes recurrentes.',
                      },
                    ].map((pillar, i) => (
                      <div key={i} className="rounded-xl bg-zinc-50 border border-zinc-200/80 p-4 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <h3 className="font-display text-sm font-bold text-zinc-950">{pillar.title}</h3>
                        </div>
                        <p className="text-xs text-zinc-600 leading-relaxed pl-7">{pillar.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CORE SERVICES SECTION (Laborax Rounded Icon + Image Cards) */}
        {(showHomeSections || activeView === 'services') && (
          <section id="services-section" className="py-16 lg:py-22 bg-zinc-50 border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'Testing & Screening Services' : 'Servicios de Pruebas y Evaluación'}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
                    {lang === 'en'
                      ? 'Seven Specialized Compliance & Diagnostic Divisions'
                      : 'Siete Divisiones Especializadas de Cumplimiento y Diagnóstico'}
                  </h2>
                </div>

                {/* Interactive Filter Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-zinc-200 self-start">
                  {(
                    [
                      ['all', lang === 'en' ? 'All Services' : 'Todos'],
                      ['drug-alcohol', lang === 'en' ? 'Drug & Alcohol' : 'Drogas y Alcohol'],
                      ['dna-biometrics', lang === 'en' ? 'DNA & Fingerprinting' : 'ADN y Huellas'],
                      ['employer-compliance', lang === 'en' ? 'Employer Compliance' : 'Cumplimiento'],
                    ] as ['all' | TestingService['category'], string][]
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setServiceFilter(key)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                        serviceFilter === key
                          ? 'bg-blue-700 text-white'
                          : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Expanded Selected Service Detail Banner */}
              {expandedService && (
                <div className="rounded-2xl border border-blue-700 bg-white p-6 lg:p-8 shadow-md space-y-5">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <p className="text-xs font-bold text-blue-700">
                        {expandedService.code}. {expandedService.deliveryMode[lang]} · {expandedService.turnaround[lang]}
                      </p>
                      <h3 className="font-display text-2xl font-extrabold text-zinc-950">
                        {expandedService.title[lang]}
                      </h3>
                      <p className="text-sm text-zinc-700 leading-relaxed">
                        {expandedService.fullDesc[lang]}
                      </p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2 shrink-0">
                      <span className="font-mono-tabular text-2xl font-extrabold text-zinc-950">
                        ${expandedService.price}.00
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(
                              expandedService.id,
                              expandedService.title[lang],
                              expandedService.price,
                              'one-time'
                            )
                          }
                          className="px-4 py-2 rounded-lg text-xs font-bold bg-zinc-950 text-white hover:bg-zinc-800 cursor-pointer"
                        >
                          {lang === 'en' ? 'Order a Test' : 'Ordenar Prueba'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openBookingModal('standard', expandedService.id)}
                          className="px-4 py-2 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                        >
                          {lang === 'en' ? 'Book Now' : 'Reservar'}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-zinc-100">
                    {expandedService.features[lang].map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-zinc-800 font-medium">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Service Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredServices.map((svc) => {
                  const Icon = getServiceIcon(svc.id);
                  return (
                    <article
                      key={svc.id}
                      className="rounded-2xl border border-zinc-200 bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:border-blue-700/60"
                    >
                      <div>
                        {svc.image && (
                          <div className="aspect-[4/3] w-full overflow-hidden border-b border-zinc-100 bg-zinc-950">
                            <SafeImage
                              src={svc.image}
                              alt={svc.title[lang]}
                              className="w-full h-full object-cover"
                              fallbackTitle={svc.title[lang]}
                            />
                          </div>
                        )}

                        <div className="p-6 space-y-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-mono-tabular font-semibold text-zinc-500">
                              {svc.turnaround[lang]}
                            </span>
                          </div>

                          <h3 className="font-display text-lg font-bold text-zinc-950">
                            {svc.code}. {svc.title[lang]}
                          </h3>

                          <p className="text-sm text-zinc-600 leading-relaxed">
                            {svc.shortDesc[lang]}
                          </p>

                          <ul className="space-y-1.5 pt-2">
                            {svc.features[lang].map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2 text-xs text-zinc-700">
                                <Check className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-zinc-100 bg-zinc-50/70 flex items-center justify-between gap-3">
                        <div>
                          <span className="text-xs text-zinc-500 block">
                            {lang === 'en' ? 'Starting at' : 'Desde'}
                          </span>
                          <span className="font-mono-tabular text-lg font-extrabold text-zinc-950">
                            ${svc.price}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              addToCart(svc.id, svc.title[lang], svc.price, 'one-time')
                            }
                            className="px-3.5 py-2 rounded-lg text-xs font-bold border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors cursor-pointer"
                          >
                            {lang === 'en' ? 'Order' : 'Ordenar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openBookingModal('standard', svc.id)}
                            className="px-3.5 py-2 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
                          >
                            {lang === 'en' ? 'Book' : 'Reservar'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* LABORAX 4-STEP TESTING WORKFLOW */}
        {showHomeSections && (
          <section className="py-16 bg-white border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  {lang === 'en' ? 'How ClearPoint Works' : 'Nuestro Proceso'}
                </p>
                <h2 className="font-display text-3xl font-extrabold text-zinc-950 tracking-tight">
                  {lang === 'en'
                    ? 'Four Steps from Order to Authorized Report'
                    : 'Cuatro Pasos de la Solicitud al Reporte Autorizado'}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    step: '01',
                    title: lang === 'en' ? 'Schedule or Dispatch' : 'Agendar o Despachar',
                    desc: lang === 'en'
                      ? 'Book online, submit an employee batch order, or request 24/7 Omaha mobile collection.'
                      : 'Reserve en línea o solicite recolección móvil 24/7 en Omaha.',
                  },
                  {
                    step: '02',
                    title: lang === 'en' ? 'Certified Collection' : 'Recolección Certificada',
                    desc: lang === 'en'
                      ? 'ID verification, electronic consent signature, and strict chain-of-custody specimen handling.'
                      : 'Verificación de identidad, consentimiento digital y cadena de custodia.',
                  },
                  {
                    step: '03',
                    title: lang === 'en' ? 'Rapid or Lab Analysis' : 'Análisis Rápido o Lab',
                    desc: lang === 'en'
                      ? 'Immediate on-site rapid clearance or laboratory MRO verification and biometric processing.'
                      : 'Resultados rápidos en sitio o verificación de laboratorio MRO.',
                  },
                  {
                    step: '04',
                    title: lang === 'en' ? 'Encrypted Portal Delivery' : 'Entrega en Portal Seguro',
                    desc: lang === 'en'
                      ? 'Authorized clients receive real-time status notifications and downloadable compliance reports.'
                      : 'Notificaciones en tiempo real y descarga segura en el portal.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 space-y-3"
                  >
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-700 text-white font-mono-tabular text-sm font-bold">
                      {item.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-zinc-950">{item.title}</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 24/7 MOBILE & ON-SITE TESTING BANNER (Black Obsidian Contrast Band) */}
        {(showHomeSections || activeView === 'mobile') && (
          <section className="py-16 lg:py-22 bg-zinc-950 text-white border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
                    <Truck className="w-4 h-4" />
                    <span>
                      {lang === 'en'
                        ? '24/7 Mobile & On-Site Specimen Collection'
                        : 'Recolección Móvil 24/7 y En Sitio'}
                    </span>
                  </div>

                  <h2
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {lang === 'en'
                      ? 'We Bring Certified Collection Directly to Your Workforce — Day or Night.'
                      : 'Llevamos Recolección Certificada Directamente a su Empresa — Día y Noche.'}
                  </h2>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {lang === 'en'
                      ? 'Eliminate employee downtime, clinic waiting rooms, and after-hours delays. Our Omaha-based mobile collectors respond to post-accident DOT events, reasonable suspicion requests, multi-employee onboarding sweeps, and private home DNA appointments.'
                      : 'Elimine tiempos muertos y salas de espera. Nuestros recolectores móviles en Omaha responden a emergencias DOT post-accidente, visitas corporativas y citas privadas.'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-1.5">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <h3 className="font-display text-sm font-bold">Emergency & After-Hours</h3>
                      <p className="text-xs text-zinc-400">
                        Immediate dispatch routing for DOT post-accident and reasonable suspicion testing.
                      </p>
                    </div>
                    <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-1.5">
                      <MapPin className="w-4 h-4 text-blue-400" />
                      <h3 className="font-display text-sm font-bold">Omaha & Surrounding NE</h3>
                      <p className="text-xs text-zinc-400">
                        Transparent zone-based mileage calculation across Omaha, Bellevue, Papillion, and Lincoln.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => openBookingModal('mobile247')}
                      className="px-6 py-3.5 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-600 text-white transition-colors cursor-pointer"
                    >
                      {lang === 'en' ? 'Request 24/7 Mobile Testing' : 'Solicitar Servicio Móvil 24/7'}
                    </button>
                    <a
                      href="tel:+14025550190"
                      className="px-5 py-3.5 rounded-lg text-xs font-bold border border-zinc-700 hover:border-white text-white transition-colors inline-flex items-center gap-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{lang === 'en' ? 'Call Now: (402) 555-0190' : 'Llamar: (402) 555-0190'}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="h-full min-h-[340px] rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-900">
                    <SafeImage
                      src={GENERATED_IMAGES.mobileUnit}
                      alt="ClearPoint mobile specimen collection specialist and transport unit"
                      className="w-full h-full object-cover"
                      fallbackTitle="ClearPoint 24/7 Mobile Unit"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* LABORAX INLINE APPOINTMENT & MOBILE BOOKING SPLIT SECTION */}
        {showHomeSections && (
          <section className="py-16 lg:py-20 bg-blue-700 text-white border-b border-blue-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    {lang === 'en' ? 'Online Appointment Scheduling' : 'Reserva de Citas en Línea'}
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    {lang === 'en'
                      ? 'Book Your Testing Appointment or Mobile Visit in Seconds.'
                      : 'Reserve su Prueba o Visita Móvil en Segundos.'}
                  </h2>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    {lang === 'en'
                      ? 'Choose your testing division, date, and collection mode. Automated SMS and email confirmations keep your team informed without exposing confidential details.'
                      : 'Elija su servicio, fecha y modalidad. Reciba confirmaciones automáticas por SMS y correo electrónico.'}
                  </p>
                  <ul className="space-y-2.5 text-xs text-blue-50 font-medium pt-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      <span>Real-time Omaha & surrounding NE dispatch routing</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      <span>Instant entry into your ClearPoint Client Portal</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                      <span>Supports individual appointments & corporate accounts</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white text-zinc-950 rounded-2xl p-6 sm:p-8 shadow-2xl">
                    {inlineBookedRef ? (
                      <div className="space-y-4 py-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-7 h-7 text-blue-700 shrink-0" />
                          <div>
                            <h3 className="font-display text-lg font-bold text-zinc-950">
                              Appointment Confirmed — {inlineBookedRef}
                            </h3>
                            <p className="text-sm text-zinc-600 mt-1">
                              Your booking has been logged to ClearPoint’s schedule and Client Portal.
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={() => setInlineBookedRef(null)}
                            className="px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-700 text-white cursor-pointer"
                          >
                            Book Another Test
                          </button>
                          <button
                            type="button"
                            onClick={() => handleNavigate('portal')}
                            className="px-5 py-2.5 rounded-lg text-xs font-bold border border-zinc-950 text-zinc-950 cursor-pointer"
                          >
                            View in Client Portal
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleInlineBookingSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                          </label>
                          <input
                            type="text"
                            required
                            value={inlineName}
                            onChange={(e) => setInlineName(e.target.value)}
                            placeholder="Jordan Vance"
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Phone (SMS Alerts) *' : 'Teléfono *'}
                          </label>
                          <input
                            type="tel"
                            required
                            value={inlinePhone}
                            onChange={(e) => setInlinePhone(e.target.value)}
                            placeholder="(402) 555-0199"
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Email Address *' : 'Correo *'}
                          </label>
                          <input
                            type="email"
                            required
                            value={inlineEmail}
                            onChange={(e) => setInlineEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Testing Service' : 'Servicio'}
                          </label>
                          <select
                            value={inlineServiceId}
                            onChange={(e) => setInlineServiceId(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                          >
                            {services.map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.title[lang]} (${s.price})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Collection Mode' : 'Modalidad'}
                          </label>
                          <select
                            value={inlineMode}
                            onChange={(e) => setInlineMode(e.target.value as 'In-Clinic' | 'Mobile 24/7')}
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                          >
                            <option value="Mobile 24/7">24/7 Mobile / On-Site (+$45 Omaha)</option>
                            <option value="In-Clinic">Scheduled Appointment</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-blue-700" />
                              {lang === 'en' ? 'Preferred Date' : 'Fecha'}
                            </span>
                          </label>
                          <input
                            type="date"
                            value={inlineDate}
                            onChange={(e) => setInlineDate(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 font-mono-tabular focus:outline-none focus:border-blue-700"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-bold text-zinc-800 mb-1">
                            {lang === 'en' ? 'Collection Location / Omaha Street Address' : 'Dirección en Omaha'}
                          </label>
                          <input
                            type="text"
                            value={inlineAddress}
                            onChange={(e) => setInlineAddress(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                          />
                        </div>
                        <div className="sm:col-span-2 pt-1 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-zinc-500">
                            Need electronic signature or multi-employee batch?{' '}
                            <button
                              type="button"
                              onClick={() => openBookingModal('mobile247')}
                              className="text-blue-700 font-bold hover:underline cursor-pointer"
                            >
                              Open Full Intake Form
                            </button>
                          </span>
                          <button
                            type="submit"
                            className="px-6 py-3 rounded-lg text-xs font-bold bg-zinc-950 hover:bg-blue-700 text-white transition-colors cursor-pointer"
                          >
                            {lang === 'en' ? 'Get Appointment' : 'Confirmar Cita'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* EMPLOYER & CORPORATE SOLUTIONS + INDUSTRIES WE SERVE */}
        {(showHomeSections || activeView === 'corporate' || activeView === 'industries') && (
          <section className="py-16 lg:py-22 bg-white border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Corporate Solutions */}
              {(showHomeSections || activeView === 'corporate') && (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-2 max-w-2xl">
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        {lang === 'en'
                          ? 'Employer & Corporate Solutions'
                          : 'Soluciones Corporativas y Gubernamentales'}
                      </p>
                      <h2 className="font-display text-3xl font-extrabold text-zinc-950 tracking-tight">
                        {lang === 'en'
                          ? 'Enterprise Compliance & Federal Contracting Readiness'
                          : 'Cumplimiento Empresarial y Contratos Gubernamentales'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQuoteOpen(true)}
                      className="px-5 py-3 rounded-lg text-xs font-bold bg-zinc-950 text-white hover:bg-blue-700 transition-colors self-start cursor-pointer"
                    >
                      {lang === 'en' ? 'Request a Corporate Quote' : 'Solicitar Cotización'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CORPORATE_SOLUTIONS.map((sol) => (
                      <div
                        key={sol.id}
                        className="rounded-2xl border border-zinc-200 p-6 flex flex-col justify-between space-y-4 hover:border-blue-700/60 transition-colors"
                      >
                        <div className="space-y-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <h3 className="font-display text-base font-bold text-zinc-950">
                            {sol.title[lang]}
                          </h3>
                          <p className="text-sm text-zinc-600 leading-relaxed">{sol.summary[lang]}</p>
                        </div>
                        <ul className="space-y-1.5 pt-3 border-t border-zinc-100">
                          {sol.deliverables[lang].map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-zinc-700">
                              <Check className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Industries We Serve (9 Sectors Interactive Matrix) */}
              {(showHomeSections || activeView === 'industries') && (
                <div className="pt-8 border-t border-zinc-200 space-y-6">
                  <div className="space-y-2 max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      {lang === 'en' ? 'Industries We Serve' : 'Industrias que Atendemos'}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 tracking-tight">
                      {lang === 'en'
                        ? 'Tailored Programs Across Nine Core Sectors'
                        : 'Programas Especializados en Nueve Sectores Clave'}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {INDUSTRIES.map((ind) => (
                        <button
                          key={ind.id}
                          type="button"
                          onClick={() => setSelectedIndustryId(ind.id)}
                          className={`text-left px-4 py-3 rounded-xl text-sm font-bold border transition-colors flex items-center justify-between cursor-pointer ${
                            selectedIndustryId === ind.id
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400'
                          }`}
                        >
                          <span>{ind.name[lang]}</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                      ))}
                    </div>

                    <div className="lg:col-span-7 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 lg:p-8 space-y-6">
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-blue-700">
                          {lang === 'en' ? 'Sector Compliance Profile' : 'Perfil Sectorial'}
                        </p>
                        <h3 className="font-display text-2xl font-extrabold text-zinc-950">
                          {activeIndustry.name[lang]}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {activeIndustry.focus[lang]}
                        </p>
                      </div>

                      <div className="space-y-3 pt-4 border-t border-zinc-200">
                        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          {lang === 'en' ? 'Recommended Screening Programs' : 'Programas Recomendados'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {activeIndustry.recommendedPrograms[lang].map((prog, pIdx) => (
                            <div key={pIdx} className="rounded-xl bg-white border border-zinc-200 p-4">
                              <FileCheck2 className="w-4 h-4 text-blue-700 mb-2" />
                              <p className="text-xs font-bold text-zinc-950">{prog}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => openBookingModal('standard')}
                          className="px-5 py-2.5 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                        >
                          {lang === 'en' ? 'Schedule for This Sector' : 'Programar Servicio'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuoteOpen(true)}
                          className="px-5 py-2.5 rounded-lg text-xs font-bold border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white cursor-pointer"
                        >
                          {lang === 'en' ? 'Request Contract Pricing' : 'Cotización de Contrato'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* PRICING & SERVICE PACKAGES */}
        {(showHomeSections || activeView === 'pricing') && (
          <section className="py-16 lg:py-22 bg-zinc-50 border-b border-zinc-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'Pricing & Service Packages' : 'Precios y Paquetes'}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight">
                    {lang === 'en'
                      ? 'Transparent Packages & Recurring Corporate Plans'
                      : 'Paquetes Transparentes y Planes Corporativos'}
                  </h2>
                </div>
                <p className="text-xs text-zinc-500">
                  {lang === 'en'
                    ? 'Stripe Card, Apple Pay, Google Pay & Corporate ACH accepted.'
                    : 'Aceptamos Stripe, Apple Pay, Google Pay y ACH Corporativo.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl flex flex-col justify-between p-7 border ${
                      pkg.highlighted
                        ? 'bg-zinc-950 text-white border-zinc-950 shadow-xl'
                        : 'bg-white text-zinc-950 border-zinc-200'
                    }`}
                  >
                    <div className="space-y-4">
                      <div>
                        <p
                          className={`text-xs font-bold ${
                            pkg.highlighted ? 'text-blue-400' : 'text-blue-700'
                          }`}
                        >
                          {pkg.audience[lang]}
                        </p>
                        <h3 className="font-display text-xl font-bold mt-1">{pkg.name[lang]}</h3>
                      </div>

                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono-tabular text-4xl font-extrabold">
                          ${pkg.price}
                        </span>
                        <span
                          className={`text-xs ${
                            pkg.highlighted ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {pkg.billing === 'monthly' ? '/ month recurring' : 'per test / bundle'}
                        </span>
                      </div>

                      <p
                        className={`text-sm leading-relaxed ${
                          pkg.highlighted ? 'text-zinc-300' : 'text-zinc-600'
                        }`}
                      >
                        {pkg.description[lang]}
                      </p>

                      <ul
                        className={`space-y-2.5 pt-4 border-t ${
                          pkg.highlighted ? 'border-zinc-800' : 'border-zinc-200'
                        }`}
                      >
                        {pkg.includedItems[lang].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                pkg.highlighted ? 'text-blue-400' : 'text-blue-700'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(pkg.id, pkg.name[lang], pkg.price, pkg.billing)
                        }
                        className={`w-full py-3.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          pkg.highlighted
                            ? 'bg-blue-700 hover:bg-blue-600 text-white'
                            : 'bg-zinc-950 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {pkg.billing === 'monthly'
                          ? lang === 'en'
                            ? 'Subscribe & Activate Plan'
                            : 'Suscribir Plan'
                          : lang === 'en'
                          ? 'Order Package Online'
                          : 'Ordenar Paquete'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SERVICE AREAS, FAQS & CONTACT US */}
        {(showHomeSections || activeView === 'contact') && (
          <section className="py-16 lg:py-22 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Service Areas + FAQs */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'Omaha & Regional Coverage' : 'Cobertura en Omaha y Nebraska'}
                  </p>
                  <h2 className="font-display text-2xl font-extrabold text-zinc-950">
                    {lang === 'en'
                      ? 'Service Areas Across Nebraska & Border Communities'
                      : 'Áreas de Servicio en Nebraska'}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Our mobile collectors dispatch throughout the Omaha metropolitan corridor and surrounding commercial zones, with scalable multi-location support for regional contracts.
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {OMAHA_SERVICE_AREAS.map((area) => (
                      <div key={area} className="rounded-xl border border-zinc-200 px-3 py-2.5 text-xs font-semibold text-zinc-800 flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'Frequently Asked Questions' : 'Preguntas Frecuentes'}
                  </p>
                  <div className="rounded-2xl border border-zinc-200 divide-y divide-zinc-200 overflow-hidden">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={idx}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 cursor-pointer"
                            aria-expanded={isOpen}
                          >
                            <span className="font-display text-sm font-bold text-zinc-950">
                              {faq.q[lang]}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 text-sm text-zinc-600 leading-relaxed">
                              {faq.a[lang]}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Direct Contact Form */}
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {lang === 'en' ? 'Contact ClearPoint' : 'Contacto Directo'}
                  </p>
                  <h2 className="font-display text-2xl font-extrabold text-zinc-950">
                    {lang === 'en'
                      ? 'Direct Inquiries & Contract Coordination'
                      : 'Consultas Directas y Coordinación'}
                  </h2>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    Reach Emily and the ClearPoint Omaha dispatch desk for individual testing questions, corporate account onboarding, or government contracting documentation.
                  </p>
                  <div className="space-y-2 pt-2 text-sm">
                    <p className="font-semibold text-zinc-950">Primary Contact: Emily</p>
                    <p className="text-zinc-600">Service Region: Omaha, Nebraska & Surrounding Areas</p>
                    <p className="font-mono-tabular font-semibold text-blue-700">
                      24/7 Dispatch Line: (402) 555-0190
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {contactSent ? (
                    <div className="rounded-xl bg-white border border-blue-200 p-6 space-y-3">
                      <p className="font-display text-base font-bold text-zinc-950">
                        {lang === 'en' ? 'Inquiry Sent Successfully' : 'Consulta Enviada'}
                      </p>
                      <p className="text-sm text-zinc-600">
                        Thank you, {contactName}. Our Omaha team will respond promptly.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setContactSent(false);
                          setContactMessage('');
                        }}
                        className="px-4 py-2 rounded-lg text-xs font-bold bg-blue-700 text-white cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (contactName.trim() && contactEmail.includes('@')) {
                          setContactSent(true);
                        }
                      }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={lang === 'en' ? 'Your Name *' : 'Su Nombre *'}
                        className="px-3.5 py-2.5 rounded-lg text-sm bg-white border border-zinc-300 focus:outline-none focus:border-blue-700"
                      />
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={lang === 'en' ? 'Email Address *' : 'Correo Electrónico *'}
                        className="px-3.5 py-2.5 rounded-lg text-sm bg-white border border-zinc-300 focus:outline-none focus:border-blue-700"
                      />
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder={lang === 'en' ? 'Phone Number' : 'Teléfono'}
                        className="sm:col-span-2 px-3.5 py-2.5 rounded-lg text-sm bg-white border border-zinc-300 focus:outline-none focus:border-blue-700"
                      />
                      <textarea
                        rows={3}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder={
                          lang === 'en'
                            ? 'How can ClearPoint assist your testing or compliance program?'
                            : '¿Cómo podemos ayudarle?'
                        }
                        className="sm:col-span-2 px-3.5 py-2.5 rounded-lg text-sm bg-white border border-zinc-300 focus:outline-none focus:border-blue-700"
                      />
                      <div className="sm:col-span-2 flex justify-end">
                        <button
                          type="submit"
                          className="px-6 py-3 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white transition-colors cursor-pointer"
                        >
                          {lang === 'en' ? 'Send Message' : 'Enviar Mensaje'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 4-COLUMN STRUCTURED FOOTER (Laborax Pattern with Newsletter Opt-In) */}
      <footer className="bg-zinc-950 text-white border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <BrandMark variant="light" />
            <p className="text-xs text-zinc-400 leading-relaxed">
              ClearPoint Lab Testing & Screening Services, LLC provides confidential 24/7 mobile and on-site drug testing, DNA collection, fingerprinting, background checks, and employer compliance across Omaha, Nebraska.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Confidentiality & Chain-of-Custody Focused</span>
            </div>
          </div>

          {/* Col 2: Services & Corporate */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
              {lang === 'en' ? 'Testing & Solutions' : 'Servicios y Soluciones'}
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              {services.slice(0, 5).map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectService(svc.id)}
                    className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                  >
                    {svc.title[lang]}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('corporate')}
                  className="hover:text-blue-400 transition-colors text-left cursor-pointer"
                >
                  {lang === 'en' ? 'Employer & DOT Consortium' : 'Consorcio DOT y Empresas'}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Actions & Policies */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
              {lang === 'en' ? 'Quick Access & Policies' : 'Acceso y Políticas'}
            </h3>
            <ul className="space-y-2 text-xs text-zinc-300">
              <li>
                <button
                  type="button"
                  onClick={() => openBookingModal('standard')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Book an Appointment' : 'Agendar Cita'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openBookingModal('mobile247')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Request 24/7 Mobile Testing' : 'Solicitar Servicio Móvil 24/7'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('portal')}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Client Portal & Admin CMS' : 'Portal Cliente y CMS'}
                </button>
              </li>
              {(
                [
                  ['privacy', lang === 'en' ? 'Privacy Policy' : 'Política de Privacidad'],
                  ['terms', lang === 'en' ? 'Terms & Conditions' : 'Términos y Condiciones'],
                  ['refund', lang === 'en' ? 'Cancellation & Refund Policy' : 'Cancelación y Reembolso'],
                  ['security', lang === 'en' ? 'Confidentiality & Data Security' : 'Confidencialidad y Seguridad'],
                ] as [PolicyKey, string][]
              ).map(([pKey, label]) => (
                <li key={pKey}>
                  <button
                    type="button"
                    onClick={() => setActivePolicy(pKey)}
                    className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter (Laborax Footer Pattern) */}
          <div className="space-y-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
              {lang === 'en' ? 'Compliance Updates & Dispatch' : 'Actualizaciones y Despacho'}
            </h3>
            <div className="text-xs text-zinc-300 space-y-1 pb-2 border-b border-zinc-800">
              <p className="font-semibold text-white">Omaha, Nebraska</p>
              <p>24/7 Mobile & On-Site Collections</p>
              <p className="font-mono-tabular text-blue-400">(402) 555-0190</p>
            </div>
            {newsletterSubscribed ? (
              <p className="text-xs font-semibold text-blue-400">
                Subscribed to ClearPoint regulatory & DOT compliance updates.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.includes('@')) setNewsletterSubscribed(true);
                }}
                className="space-y-2 pt-1"
              >
                <p className="text-xs text-zinc-400">
                  {lang === 'en'
                    ? 'Receive DOT & workplace screening compliance updates.'
                    : 'Reciba actualizaciones de cumplimiento DOT.'}
                </p>
                <div className="flex gap-1.5">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Work email"
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg text-xs bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-600 text-white shrink-0 cursor-pointer"
                  >
                    Join
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-zinc-900 py-5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} ClearPoint Lab Testing & Screening Services, LLC. All rights reserved.
            </p>
            <p>Omaha, Nebraska · Individual, Corporate & Government Screening</p>
          </div>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <BookingModal
        isOpen={bookingOpen}
        initialMode={bookingMode}
        initialServiceId={bookingServiceId}
        lang={lang}
        services={services}
        onClose={() => setBookingOpen(false)}
        onCreateBooking={(newOrder, dispatch) => {
          setOrders((prev) => [newOrder, ...prev]);
          if (dispatch) setDispatches((prev) => [dispatch, ...prev]);
        }}
      />

      <QuoteModal
        isOpen={quoteOpen}
        lang={lang}
        onClose={() => setQuoteOpen(false)}
      />

      <CartDrawer
        isOpen={cartOpen}
        lang={lang}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onCheckoutSuccess={(newOrders) => {
          setOrders((prev) => [...newOrders, ...prev]);
          setCart([]);
        }}
      />

      <PolicyModal
        policy={activePolicy}
        lang={lang}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}

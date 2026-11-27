import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  FileText,
  CreditCard,
  Users,
  Plus,
  CheckCircle2,
  Download,
  Sliders,
  Truck,
  Lock,
} from 'lucide-react';
import {
  Language,
  TestingService,
  PricingPackage,
  ScreeningOrder,
  MobileDispatchRequest,
} from '../data/clearpointData';

interface ClientPortalViewProps {
  lang: Language;
  services: TestingService[];
  packages: PricingPackage[];
  orders: ScreeningOrder[];
  dispatches: MobileDispatchRequest[];
  onAddOrder: (order: ScreeningOrder) => void;
  onUpdateOrderStatus: (
    orderId: string,
    status: ScreeningOrder['status'],
    reportSummary?: string
  ) => void;
  onUpdateDispatchStatus: (
    dispatchId: string,
    status: MobileDispatchRequest['status']
  ) => void;
  onUpdateServicePrice: (serviceId: string, newPrice: number) => void;
  onUpdatePackagePrice: (packageId: string, newPrice: number) => void;
}

type PortalRole = 'corporate' | 'individual' | 'admin';
type PortalTab = 'tracking' | 'batch' | 'reports' | 'billing' | 'admin-cms';

export const ClientPortalView: React.FC<ClientPortalViewProps> = ({
  lang,
  services,
  packages,
  orders,
  dispatches,
  onAddOrder,
  onUpdateOrderStatus,
  onUpdateDispatchStatus,
  onUpdateServicePrice,
  onUpdatePackagePrice,
}) => {
  const [authenticated, setAuthenticated] = useState(true);
  const [role, setRole] = useState<PortalRole>('corporate');
  const [activeTab, setActiveTab] = useState<PortalTab>('tracking');
  const [mfaCode, setMfaCode] = useState('482910');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Batch employee screening state
  const [batchCompany, setBatchCompany] = useState('Midwest Freight Logistics LLC');
  const [batchEmployees, setBatchEmployees] = useState('Carlos Mendez\nAshley Brooks');
  const [batchServiceId, setBatchServiceId] = useState(services[0]?.id || '');
  const [batchMode, setBatchMode] = useState<'Mobile 24/7' | 'On-Site' | 'In-Clinic'>('On-Site');
  const [batchSuccess, setBatchSuccess] = useState('');

  // Report viewer
  const [selectedReport, setSelectedReport] = useState<ScreeningOrder | null>(null);

  // Subscription state
  const [subActive, setSubActive] = useState(true);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.donorOrEmployee.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.serviceName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
    const matchesRole = role === 'individual' ? order.company.includes('Individual') || order.donorOrEmployee === 'Marcus Vance' : true;
    return matchesSearch && matchesStatus && matchesRole;
  });

  const handleBatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const names = batchEmployees
      .split('\n')
      .map((n) => n.trim())
      .filter(Boolean);
    if (names.length === 0) return;

    const svc = services.find((s) => s.id === batchServiceId) || services[0];
    names.forEach((name, idx) => {
      onAddOrder({
        id: `CP-2026-${Math.floor(4700 + Math.random() * 5000) + idx}`,
        donorOrEmployee: name,
        company: batchCompany.trim() || 'Corporate Account',
        serviceName: svc.title[lang],
        mode: batchMode,
        scheduledAt: '2026-11-29 09:00 AM',
        location: 'Omaha Metro Dispatch',
        status: 'Scheduled',
        amount: svc.price,
        paymentStatus: 'Invoiced',
      });
    });

    setBatchSuccess(
      lang === 'en'
        ? `${names.length} screening request(s) queued and electronic donor invitations generated.`
        : `${names.length} solicitudes registradas.`
    );
    setBatchEmployees('');
  };

  if (!authenticated) {
    return (
      <section className="py-16 bg-zinc-50 min-h-[75vh] flex items-center justify-center px-4">
        <div className="bg-white border border-zinc-200 max-w-md w-full p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-700 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-950">
                {lang === 'en' ? 'ClearPoint Secure Portal' : 'Portal Seguro ClearPoint'}
              </h2>
              <p className="text-xs text-zinc-500">Multi-Factor Verified Access</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">Account Email</label>
              <input
                type="email"
                defaultValue="emily@clearpointscreening.com"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                6-Digit MFA Verification Code
              </label>
              <input
                type="text"
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 font-mono-tabular tracking-widest"
              />
            </div>
            <button
              type="button"
              onClick={() => setAuthenticated(true)}
              className="w-full py-3 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
            >
              {lang === 'en' ? 'Verify & Enter Portal' : 'Verificar e Ingresar'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-zinc-50 min-h-[82vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Portal Workspace Bar */}
        <div className="bg-white border border-zinc-200 p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-blue-700">
              {role === 'admin'
                ? 'ClearPoint Administrative Console · Emily (Owner)'
                : role === 'corporate'
                ? 'Corporate Account Dashboard · Midwest Freight Logistics LLC'
                : 'Individual Client Account · Protected Access'}
            </p>
            <h1 className="font-display text-2xl font-bold text-zinc-950 mt-0.5">
              {role === 'admin'
                ? lang === 'en'
                  ? 'Admin CMS, Pricing & Dispatch Manager'
                  : 'Panel Administrativo CMS y Despacho'
                : lang === 'en'
                ? 'Client Screening & Compliance Portal'
                : 'Portal de Evaluación y Cumplimiento'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center p-1 bg-zinc-100 border border-zinc-200">
              {(
                [
                  ['corporate', 'Corporate HR'],
                  ['individual', 'Individual'],
                  ['admin', 'Admin CMS (Emily)'],
                ] as [PortalRole, string][]
              ).map(([r, label]) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    if (r === 'admin') setActiveTab('admin-cms');
                    else if (activeTab === 'admin-cms') setActiveTab('tracking');
                  }}
                  className={`px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    role === r ? 'bg-zinc-950 text-white' : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setAuthenticated(false)}
              className="px-3 py-2 text-xs font-semibold border border-zinc-300 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              Lock / MFA
            </button>
          </div>
        </div>

        {/* Navigation Tabs + Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6 items-start">
          {/* Sidebar */}
          <aside className="bg-white border border-zinc-200 p-3 space-y-1">
            {(
              [
                ['tracking', lang === 'en' ? 'Track Testing Status' : 'Rastrear Pruebas', Search],
                ['batch', lang === 'en' ? 'Order & Batch Screening' : 'Ordenar Pruebas', Plus],
                ['reports', lang === 'en' ? 'Authorized Reports' : 'Reportes Autorizados', FileText],
                ['billing', lang === 'en' ? 'Billing & Subscriptions' : 'Pagos y Suscripciones', CreditCard],
                ...(role === 'admin'
                  ? ([['admin-cms', 'Admin CMS & Dispatch', Sliders]] as [PortalTab, string, typeof Search][])
                  : []),
              ] as [PortalTab, string, typeof Search][]
            ).map(([tab, label, Icon]) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-bold text-left transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-blue-700 text-white'
                    : 'text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}

            <div className="pt-4 mt-4 border-t border-zinc-200 px-3 pb-2 space-y-1.5 text-xs text-zinc-500">
              <div className="flex items-center gap-1.5 font-semibold text-zinc-800">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                <span>SSL & Role-Based Access</span>
              </div>
              <p className="leading-relaxed">
                Authorized personnel only. All report downloads are logged with timestamp & user ID.
              </p>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="bg-white border border-zinc-200 p-6 space-y-6">
            {activeTab === 'tracking' && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-zinc-950">
                      {lang === 'en' ? 'Live Testing & Specimen Tracking' : 'Seguimiento de Pruebas'}
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Real-time chain-of-custody status across scheduled, collected, and laboratory stages.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search donor, ID, or test..."
                      className="px-3 py-2 text-xs border border-zinc-300 w-52 focus:outline-none focus:border-blue-700"
                    />
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 text-xs border border-zinc-300 bg-white"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Specimen Collected">Specimen Collected</option>
                      <option value="In Lab Analysis">In Lab Analysis</option>
                      <option value="Authorized Report Ready">Authorized Report Ready</option>
                    </select>
                  </div>
                </div>

                {/* KPI Summary Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="border border-zinc-200 p-4">
                    <span className="text-xs text-zinc-500 block">Total Active Orders</span>
                    <span className="font-mono-tabular text-2xl font-bold text-zinc-950">
                      {filteredOrders.length}
                    </span>
                  </div>
                  <div className="border border-zinc-200 p-4">
                    <span className="text-xs text-zinc-500 block">In Lab Analysis</span>
                    <span className="font-mono-tabular text-2xl font-bold text-blue-700">
                      {filteredOrders.filter((o) => o.status === 'In Lab Analysis').length}
                    </span>
                  </div>
                  <div className="border border-zinc-200 p-4">
                    <span className="text-xs text-zinc-500 block">Reports Ready</span>
                    <span className="font-mono-tabular text-2xl font-bold text-zinc-950">
                      {filteredOrders.filter((o) => o.status === 'Authorized Report Ready').length}
                    </span>
                  </div>
                  <div className="border border-zinc-200 p-4">
                    <span className="text-xs text-zinc-500 block">24/7 Mobile Units</span>
                    <span className="font-mono-tabular text-2xl font-bold text-zinc-950">
                      {dispatches.length}
                    </span>
                  </div>
                </div>

                {/* Data Table */}
                <div className="overflow-x-auto border border-zinc-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 font-bold">
                        <th className="py-3 px-4">Order ID</th>
                        <th className="py-3 px-4">Donor / Employee</th>
                        <th className="py-3 px-4">Service</th>
                        <th className="py-3 px-4">Mode & Schedule</th>
                        <th className="py-3 px-4">Current Status</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200">
                      {filteredOrders.map((o) => (
                        <tr key={o.id} className="hover:bg-zinc-50/70">
                          <td className="py-3 px-4 font-mono-tabular font-semibold text-zinc-950">
                            {o.id}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-zinc-950">{o.donorOrEmployee}</p>
                            <p className="text-zinc-500">{o.company}</p>
                          </td>
                          <td className="py-3 px-4 font-medium text-zinc-800">{o.serviceName}</td>
                          <td className="py-3 px-4">
                            <p className="text-zinc-900 font-medium">{o.mode}</p>
                            <p className="text-zinc-500 font-mono-tabular">{o.scheduledAt}</p>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`font-semibold ${
                                o.status === 'Authorized Report Ready'
                                  ? 'text-blue-700'
                                  : 'text-zinc-800'
                              }`}
                            >
                              {o.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono-tabular font-semibold text-zinc-950">
                            ${o.amount}.00
                          </td>
                        </tr>
                      ))}
                      {filteredOrders.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-10 text-center text-zinc-500">
                            No matching testing orders found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {activeTab === 'batch' && (
              <div className="space-y-5 max-w-2xl">
                <div>
                  <h2 className="font-display text-lg font-bold text-zinc-950">
                    {lang === 'en'
                      ? 'Submit Individual or Multi-Employee Screening Request'
                      : 'Enviar Orden Individual o por Lote'}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    Enter one or more employee names (one per line) to dispatch electronic consent invitations and queue collections.
                  </p>
                </div>

                {batchSuccess && (
                  <div className="p-3.5 bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{batchSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleBatchSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1">
                        Company / Account Name
                      </label>
                      <input
                        type="text"
                        value={batchCompany}
                        onChange={(e) => setBatchCompany(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-zinc-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-800 mb-1">
                        Collection Mode
                      </label>
                      <select
                        value={batchMode}
                        onChange={(e) => setBatchMode(e.target.value as typeof batchMode)}
                        className="w-full px-3 py-2 text-sm border border-zinc-300 bg-white"
                      >
                        <option value="On-Site">On-Site Corporate Sweep</option>
                        <option value="Mobile 24/7">24/7 Mobile Collector Dispatch</option>
                        <option value="In-Clinic">Scheduled Collection Site</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1">
                      Testing & Screening Package
                    </label>
                    <select
                      value={batchServiceId}
                      onChange={(e) => setBatchServiceId(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-zinc-300 bg-white"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.code}. {s.title[lang]} (${s.price})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1">
                      Employee / Donor Full Names (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={batchEmployees}
                      onChange={(e) => setBatchEmployees(e.target.value)}
                      placeholder="Jordan Taylor&#10;Samantha Lee"
                      className="w-full px-3 py-2 text-sm border border-zinc-300"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
                  >
                    Submit Screening Order(s)
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-zinc-950">
                    Authorized Reports & Compliance Certificates
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    Encrypted result summaries accessible strictly to authorized account holders.
                  </p>
                </div>

                <div className="divide-y divide-zinc-200 border border-zinc-200">
                  {orders
                    .filter((o) => o.status === 'Authorized Report Ready')
                    .map((o) => (
                      <div key={o.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono-tabular text-zinc-500">
                            {o.id} · {o.scheduledAt}
                          </p>
                          <p className="text-sm font-bold text-zinc-950 mt-0.5">
                            {o.donorOrEmployee} — {o.serviceName}
                          </p>
                          <p className="text-xs text-blue-700 font-semibold mt-0.5">
                            {o.reportSummary || 'Authorized Compliance Clearance Available'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedReport(o)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors shrink-0 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>View Official Summary</span>
                        </button>
                      </div>
                    ))}
                </div>

                {selectedReport && (
                  <div className="border border-blue-200 bg-blue-50/40 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-bold text-zinc-950">
                        Official Chain-of-Custody Report Summary — {selectedReport.id}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setSelectedReport(null)}
                        className="text-xs font-bold text-zinc-600 hover:text-zinc-950 cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-zinc-500 block">Donor</span>
                        <span className="font-semibold text-zinc-950">{selectedReport.donorOrEmployee}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Organization</span>
                        <span className="font-semibold text-zinc-950">{selectedReport.company}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500 block">Verification Outcome</span>
                        <span className="font-semibold text-blue-700">
                          {selectedReport.reportSummary || 'Cleared / Compliant'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 pb-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-zinc-950">
                      Billing, Invoices & Recurring Subscriptions
                    </h2>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Stripe card processing, Apple/Google Pay, and Corporate ACH billing controls.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubActive(!subActive)}
                    className={`px-4 py-2 text-xs font-bold border cursor-pointer ${
                      subActive
                        ? 'border-blue-700 text-blue-700 bg-blue-50'
                        : 'border-zinc-300 text-zinc-700'
                    }`}
                  >
                    {subActive ? 'Employer Plan: Active ($249/mo)' : 'Employer Plan: Paused (Resume)'}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border border-zinc-200 p-4 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Primary Payment Method
                    </p>
                    <p className="text-sm font-bold text-zinc-950">Corporate ACH Checking •••• 8412</p>
                    <p className="text-xs text-zinc-500">Auto-pay enabled for monthly DOT Consortium & screening invoices.</p>
                  </div>
                  <div className="border border-zinc-200 p-4 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Authorized Account Users
                    </p>
                    <div className="flex items-center gap-2 text-xs text-zinc-800">
                      <Users className="w-4 h-4 text-blue-700" />
                      <span>Emily (Admin) · Safety Director (HR & Reports) · Billing Clerk (Invoices Only)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'admin-cms' && role === 'admin' && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-lg font-bold text-zinc-950">
                    Emily’s Administrative CMS & Dispatch Control
                  </h2>
                  <p className="text-xs text-zinc-500 mt-1">
                    Update live service rates, manage 24/7 mobile dispatch requests, and release authorized reports without developer intervention.
                  </p>
                </div>

                {/* 24/7 Mobile Dispatch Queue */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-700" />
                    <h3 className="font-display text-sm font-bold text-zinc-950">
                      24/7 Mobile Testing Dispatch Queue
                    </h3>
                  </div>
                  <div className="divide-y divide-zinc-200 border border-zinc-200">
                    {dispatches.map((d) => (
                      <div key={d.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div>
                          <p className="font-bold text-zinc-950">
                            {d.id} · {d.organization} ({d.urgency})
                          </p>
                          <p className="text-zinc-600 mt-0.5">
                            {d.serviceType} — {d.address} · {d.phone}
                          </p>
                        </div>
                        <select
                          value={d.status}
                          onChange={(e) =>
                            onUpdateDispatchStatus(
                              d.id,
                              e.target.value as MobileDispatchRequest['status']
                            )
                          }
                          className="px-3 py-1.5 border border-zinc-300 bg-white font-semibold"
                        >
                          <option value="New Request">New Request</option>
                          <option value="Collector Assigned">Collector Assigned</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Status & Report Release */}
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-zinc-950">
                    Manage Appointments & Release Reports
                  </h3>
                  <div className="divide-y divide-zinc-200 border border-zinc-200">
                    {orders.map((o) => (
                      <div key={o.id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div>
                          <span className="font-mono-tabular font-bold text-zinc-950">{o.id}</span>
                          <span className="mx-2 text-zinc-400">·</span>
                          <span className="font-semibold">{o.donorOrEmployee}</span>
                          <span className="mx-2 text-zinc-400">·</span>
                          <span className="text-zinc-600">{o.serviceName}</span>
                        </div>
                        <select
                          value={o.status}
                          onChange={(e) =>
                            onUpdateOrderStatus(
                              o.id,
                              e.target.value as ScreeningOrder['status'],
                              e.target.value === 'Authorized Report Ready'
                                ? 'Verified Negative / Compliant · Released by ClearPoint Admin'
                                : undefined
                            )
                          }
                          className="px-3 py-1.5 border border-zinc-300 bg-white font-semibold"
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Specimen Collected">Specimen Collected</option>
                          <option value="In Lab Analysis">In Lab Analysis</option>
                          <option value="Authorized Report Ready">Authorized Report Ready</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Service & Package Pricing Editor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-sm font-bold text-zinc-950">
                      Live Service Pricing (Updates Site Instantly)
                    </h3>
                    <div className="border border-zinc-200 divide-y divide-zinc-200">
                      {services.map((svc) => (
                        <div key={svc.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                          <span className="font-semibold text-zinc-800">{svc.title.en}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-zinc-500">$</span>
                            <input
                              type="number"
                              min={1}
                              value={svc.price}
                              onChange={(e) =>
                                onUpdateServicePrice(svc.id, Math.max(1, Number(e.target.value)))
                              }
                              className="w-20 px-2 py-1 border border-zinc-300 font-mono-tabular text-right"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-display text-sm font-bold text-zinc-950">
                      Live Package Pricing
                    </h3>
                    <div className="border border-zinc-200 divide-y divide-zinc-200">
                      {packages.map((pkg) => (
                        <div key={pkg.id} className="p-3 flex items-center justify-between gap-3 text-xs">
                          <span className="font-semibold text-zinc-800">{pkg.name.en}</span>
                          <div className="flex items-center gap-1">
                            <span className="text-zinc-500">$</span>
                            <input
                              type="number"
                              min={1}
                              value={pkg.price}
                              onChange={(e) =>
                                onUpdatePackagePrice(pkg.id, Math.max(1, Number(e.target.value)))
                              }
                              className="w-20 px-2 py-1 border border-zinc-300 font-mono-tabular text-right"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

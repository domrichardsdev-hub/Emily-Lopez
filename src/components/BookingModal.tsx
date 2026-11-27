import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import {
  Language,
  TestingService,
  ScreeningOrder,
  MobileDispatchRequest,
} from '../data/clearpointData';

interface BookingModalProps {
  isOpen: boolean;
  initialMode: 'standard' | 'mobile247';
  initialServiceId?: string;
  lang: Language;
  services: TestingService[];
  onClose: () => void;
  onCreateBooking: (
    order: ScreeningOrder,
    mobileDispatch?: MobileDispatchRequest
  ) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialMode,
  initialServiceId,
  lang,
  services,
  onClose,
  onCreateBooking,
}) => {
  const [mode, setMode] = useState<'standard' | 'mobile247'>(initialMode);
  const [serviceId, setServiceId] = useState<string>(initialServiceId || services[0]?.id || '');
  const [donorName, setDonorName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('Omaha, NE');
  const [zone, setZone] = useState<'omaha-metro' | 'surrounding-ne'>('omaha-metro');
  const [date, setDate] = useState('2026-11-28');
  const [timeSlot, setTimeSlot] = useState('09:30 AM');
  const [urgency, setUrgency] = useState<'Urgent After-Hours' | 'Same-Day Mobile' | 'Scheduled On-Site'>('Same-Day Mobile');
  const [consentChecked, setConsentChecked] = useState(false);
  const [signature, setSignature] = useState('');
  const [error, setError] = useState('');
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      if (initialServiceId) setServiceId(initialServiceId);
      setConfirmedId(null);
      setError('');
    }
  }, [isOpen, initialMode, initialServiceId]);

  if (!isOpen) return null;

  const selectedService = services.find((s) => s.id === serviceId) || services[0];
  const mobileTravelFee = mode === 'mobile247' ? (zone === 'omaha-metro' ? 45 : 75) : 0;
  const totalAmount = (selectedService?.price || 0) + mobileTravelFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !phone.trim() || !email.includes('@')) {
      setError(
        lang === 'en'
          ? 'Please enter a valid full name, phone number, and email address.'
          : 'Ingrese un nombre completo, teléfono y correo electrónico válidos.'
      );
      return;
    }
    if (!consentChecked || !signature.trim()) {
      setError(
        lang === 'en'
          ? 'Electronic consent authorization and typed signature are required.'
          : 'Se requiere autorización de consentimiento electrónico y firma.'
      );
      return;
    }

    const orderId = `CP-2026-${Math.floor(4200 + Math.random() * 5700)}`;
    const newOrder: ScreeningOrder = {
      id: orderId,
      donorOrEmployee: donorName.trim(),
      company: company.trim() || 'Individual Client',
      serviceName: selectedService.title[lang],
      mode: mode === 'mobile247' ? 'Mobile 24/7' : 'In-Clinic',
      scheduledAt: `${date} ${timeSlot}`,
      location: address.trim(),
      status: 'Scheduled',
      amount: totalAmount,
      paymentStatus: 'Invoiced',
    };

    const dispatch: MobileDispatchRequest | undefined =
      mode === 'mobile247'
        ? {
            id: `DSP-${Math.floor(910 + Math.random() * 80)}`,
            requesterName: donorName.trim(),
            organization: company.trim() || 'Private Residence / Individual',
            phone: phone.trim(),
            address: address.trim(),
            urgency,
            serviceType: selectedService.title.en,
            requestedTime: urgency === 'Urgent After-Hours' ? 'Immediate Dispatch' : `${date} ${timeSlot}`,
            status: 'New Request',
          }
        : undefined;

    onCreateBooking(newOrder, dispatch);
    setConfirmedId(orderId);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-white w-full max-w-2xl border border-zinc-200 shadow-2xl my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 bg-zinc-950 text-white">
          <div>
            <p className="text-xs font-semibold text-blue-400">
              {mode === 'mobile247'
                ? lang === 'en'
                  ? 'Omaha 24/7 Mobile & Urgent Dispatch'
                  : 'Despacho Móvil 24/7 en Omaha'
                : lang === 'en'
                ? 'Online Appointment Scheduling'
                : 'Programación de Citas en Línea'}
            </p>
            <h2 id="booking-modal-title" className="font-display text-xl font-bold mt-0.5">
              {lang === 'en' ? 'Schedule Testing & Specimen Collection' : 'Programar Prueba y Recolección'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedId ? (
          <div className="p-8 space-y-6">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-8 h-8 text-blue-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {lang === 'en' ? 'Appointment & Authorization Recorded' : 'Cita y Autorización Registradas'}
                </h3>
                <p className="text-sm text-zinc-600 mt-1">
                  {lang === 'en'
                    ? 'Your request has been logged into the ClearPoint schedule and Client Portal. SMS and email confirmation alerts are dispatched upon collector assignment.'
                    : 'Su solicitud ha sido registrada en el calendario y Portal del Cliente de ClearPoint.'}
                </p>
              </div>
            </div>

            <div className="bg-zinc-50 border border-zinc-200 p-5 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-zinc-500 block">Tracking Reference</span>
                <span className="font-mono-tabular font-semibold text-zinc-950">{confirmedId}</span>
              </div>
              <div>
                <span className="text-xs text-zinc-500 block">Service</span>
                <span className="font-semibold text-zinc-950">{selectedService.title[lang]}</span>
              </div>
              <div>
                <span className="text-xs text-zinc-500 block">Dispatch Mode</span>
                <span className="font-semibold text-zinc-950">
                  {mode === 'mobile247' ? '24/7 Mobile & On-Site' : 'Scheduled Collection'}
                </span>
              </div>
              <div>
                <span className="text-xs text-zinc-500 block">Estimated Total</span>
                <span className="font-mono-tabular font-bold text-blue-700">${totalAmount}.00</span>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
              >
                {lang === 'en' ? 'Done' : 'Listo'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            {/* Mode Switch */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-100 border border-zinc-200">
              <button
                type="button"
                onClick={() => setMode('standard')}
                className={`py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'standard'
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {lang === 'en' ? 'Standard Appointment' : 'Cita Estándar'}
              </button>
              <button
                type="button"
                onClick={() => setMode('mobile247')}
                className={`py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'mobile247'
                    ? 'bg-blue-700 text-white'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {lang === 'en' ? '24/7 Mobile / Urgent On-Site' : 'Móvil 24/7 / Urgente En Sitio'}
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  {lang === 'en' ? 'Testing & Screening Service' : 'Servicio de Prueba'}
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.code}. {s.title[lang]} — ${s.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  {lang === 'en' ? 'Full Name / Donor Name *' : 'Nombre Completo *'}
                </label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="e.g. Jordan Vance"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  {lang === 'en' ? 'Company / Organization (Optional)' : 'Empresa / Organización'}
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Midwest Freight LLC"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  {lang === 'en' ? 'Phone Number (SMS Alerts) *' : 'Teléfono (Alertas SMS) *'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(402) 555-0199"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  {lang === 'en' ? 'Email Address *' : 'Correo Electrónico *'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@company.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-700" />
                    {lang === 'en' ? 'Preferred Date' : 'Fecha Preferida'}
                  </span>
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700 font-mono-tabular"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-700" />
                    {lang === 'en' ? 'Time Window' : 'Horario'}
                  </span>
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                >
                  <option value="07:00 AM">07:00 AM – 09:00 AM</option>
                  <option value="09:30 AM">09:30 AM – 11:30 AM</option>
                  <option value="01:00 PM">01:00 PM – 03:00 PM</option>
                  <option value="03:30 PM">03:30 PM – 05:30 PM</option>
                  <option value="After-Hours 24/7">After-Hours / Urgent Dispatch</option>
                </select>
              </div>

              {mode === 'mobile247' && (
                <>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-700" />
                        {lang === 'en' ? 'Mobile Collection Street Address (Omaha & Surrounding NE)' : 'Dirección de Recolección Móvil'}
                      </span>
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address, suite/dock number, city, NE"
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                      {lang === 'en' ? 'Service Coverage Zone' : 'Zona de Cobertura'}
                    </label>
                    <select
                      value={zone}
                      onChange={(e) => setZone(e.target.value as 'omaha-metro' | 'surrounding-ne')}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="omaha-metro">Omaha Metro / Bellevue / Papillion (+$45 dispatch)</option>
                      <option value="surrounding-ne">Lincoln / Fremont / Surrounding NE (+$75 mileage)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-800 mb-1.5">
                      {lang === 'en' ? 'Dispatch Urgency' : 'Prioridad de Despacho'}
                    </label>
                    <select
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value as typeof urgency)}
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                    >
                      <option value="Same-Day Mobile">Same-Day Mobile Collection</option>
                      <option value="Urgent After-Hours">Urgent After-Hours / Post-Accident</option>
                      <option value="Scheduled On-Site">Scheduled Corporate On-Site</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {/* Electronic Consent & Signature */}
            <div className="bg-zinc-50 border border-zinc-200 p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-900">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                <span>{lang === 'en' ? 'Electronic Consent & Chain-of-Custody Authorization' : 'Consentimiento Electrónico y Autorización'}</span>
              </div>
              <label className="flex items-start gap-2.5 text-xs text-zinc-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 accent-blue-700"
                />
                <span>
                  {lang === 'en'
                    ? 'I authorize ClearPoint Lab Testing & Screening Services, LLC to perform the requested specimen collection/screening and transmit authorized reports solely to designated recipients.'
                    : 'Autorizo a ClearPoint Lab Testing & Screening Services, LLC a realizar la recolección solicitada y transmitir los reportes únicamente a los destinatarios autorizados.'}
                </span>
              </label>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  {lang === 'en' ? 'Typed Electronic Signature *' : 'Firma Electrónica *'}
                </label>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  placeholder="Type your full legal name"
                  className="w-full px-3 py-2 text-sm bg-white border border-zinc-300 focus:outline-none focus:border-blue-700 italic"
                />
              </div>
            </div>

            {/* Summary & Submit */}
            <div className="pt-3 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-zinc-500 block">
                  {lang === 'en' ? 'Estimated Service Total' : 'Total Estimado'}
                </span>
                <span className="font-mono-tabular text-xl font-bold text-zinc-950">
                  ${totalAmount}.00
                </span>
                {mobileTravelFee > 0 && (
                  <span className="text-xs text-zinc-500 ml-2">
                    (includes ${mobileTravelFee} mobile dispatch)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-bold text-zinc-700 border border-zinc-300 hover:bg-zinc-50 cursor-pointer"
                >
                  {lang === 'en' ? 'Cancel' : 'Cancelar'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
                >
                  {lang === 'en' ? 'Confirm Booking' : 'Confirmar Cita'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

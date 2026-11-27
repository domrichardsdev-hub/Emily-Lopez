import React, { useState } from 'react';
import { X, Building2, CheckCircle2 } from 'lucide-react';
import { Language, INDUSTRIES } from '../data/clearpointData';

interface QuoteModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, lang, onClose }) => {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState(INDUSTRIES[0].name.en);
  const [headcount, setHeadcount] = useState('25–100 Employees');
  const [programType, setProgramType] = useState('DOT Consortium & Random Testing');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div className="bg-white w-full max-w-xl border border-zinc-200 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-200 bg-zinc-950 text-white">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs text-blue-400 font-semibold">
                {lang === 'en' ? 'Corporate & Government Contracting' : 'Contratos Corporativos y Gobierno'}
              </p>
              <h2 id="quote-modal-title" className="font-display text-lg font-bold">
                {lang === 'en' ? 'Request a Business Quote' : 'Solicitar Cotización Empresarial'}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center text-zinc-300 hover:text-white border border-zinc-800 cursor-pointer"
            aria-label="Close quote modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 space-y-5">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-7 h-7 text-blue-700 shrink-0" />
              <div>
                <h3 className="font-display text-lg font-bold text-zinc-950">
                  {lang === 'en' ? 'Corporate Quote Request Received' : 'Solicitud de Cotización Recibida'}
                </h3>
                <p className="text-sm text-zinc-600 mt-1">
                  {lang === 'en'
                    ? `Thank you, ${contactName || 'Partner'}. Emily and the ClearPoint Omaha corporate accounts team will prepare a volume schedule for ${companyName}.`
                    : `Gracias. El equipo corporativo de ClearPoint Omaha preparará una propuesta para ${companyName}.`}
                </p>
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Cerrar'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Organization / Agency Name *' : 'Empresa o Agencia *'}
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Primary Contact Name *' : 'Nombre de Contacto *'}
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Work Email *' : 'Correo Corporativo *'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Phone Number' : 'Teléfono'}
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Industry Sector' : 'Sector Industrial'}
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                >
                  {INDUSTRIES.map((i) => (
                    <option key={i.id} value={i.name.en}>
                      {i.name[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Workforce Size' : 'Tamaño de Personal'}
                </label>
                <select
                  value={headcount}
                  onChange={(e) => setHeadcount(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                >
                  <option value="1–24 Employees">1–24 Employees</option>
                  <option value="25–100 Employees">25–100 Employees</option>
                  <option value="100–500 Employees">100–500 Employees</option>
                  <option value="500+ / Gov Contract">500+ / State & Federal Contract</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Primary Program Requirement' : 'Programa Principal'}
                </label>
                <select
                  value={programType}
                  onChange={(e) => setProgramType(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 bg-white focus:outline-none focus:border-blue-700"
                >
                  <option value="DOT Consortium & Random Testing">DOT Consortium & Random Testing</option>
                  <option value="24/7 Mobile Post-Accident Coverage">24/7 Mobile Post-Accident Coverage</option>
                  <option value="Pre-Employment Drug + Fingerprinting + Background">Pre-Employment Drug + Fingerprinting + Background</option>
                  <option value="Government / Federal RFP Contract">Government / Federal RFP Contract</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-zinc-800 mb-1">
                  {lang === 'en' ? 'Locations, Shift Hours & Notes' : 'Ubicaciones y Notas'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Omaha jobsite locations, estimated monthly screenings, or RFP details..."
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-bold text-zinc-700 border border-zinc-300 cursor-pointer"
              >
                {lang === 'en' ? 'Cancel' : 'Cancelar'}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
              >
                {lang === 'en' ? 'Submit Quote Request' : 'Enviar Solicitud'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

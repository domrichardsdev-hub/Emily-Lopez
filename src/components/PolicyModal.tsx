import React from 'react';
import { X, Shield } from 'lucide-react';
import { Language } from '../data/clearpointData';

export type PolicyKey = 'privacy' | 'terms' | 'refund' | 'security';

interface PolicyModalProps {
  policy: PolicyKey | null;
  lang: Language;
  onClose: () => void;
}

const POLICY_CONTENT: Record<
  PolicyKey,
  { title: { en: string; es: string }; body: { en: string[]; es: string[] } }
> = {
  privacy: {
    title: { en: 'Privacy Policy', es: 'Política de Privacidad' },
    body: {
      en: [
        'ClearPoint Lab Testing & Screening Services, LLC collects personal and corporate information strictly as required to perform authorized specimen collections, chain-of-custody documentation, appointment scheduling, and billing.',
        'Personal testing records, donor identifiers, and laboratory reports are never sold, publicly displayed, or shared with unauthorized third parties.',
        'Data access is governed by strict role-based controls and applicable federal DOT 49 CFR Part 40 and healthcare privacy standards.',
      ],
      es: [
        'ClearPoint Lab Testing & Screening Services, LLC recopila información únicamente para realizar recolecciones autorizadas, cadena de custodia, citas y facturación.',
        'Los registros personales y resultados nunca se venden ni se muestran públicamente.',
      ],
    },
  },
  terms: {
    title: { en: 'Terms & Conditions', es: 'Términos y Condiciones' },
    body: {
      en: [
        'All specimen collections require valid government-issued photo identification and electronic or written donor authorization prior to collection.',
        'Corporate accounts and recurring subscription plans operate under agreed billing cycles via Stripe or ACH bank settlement.',
        'Mobile dispatch travel fees apply based on mileage outside the primary Omaha metropolitan service corridor.',
      ],
      es: [
        'Todas las recolecciones requieren identificación oficial vigente y autorización del donante.',
        'Las cuentas corporativas operan bajo ciclos acordados mediante Stripe o transferencia ACH.',
      ],
    },
  },
  refund: {
    title: { en: 'Cancellation & Refund Policy', es: 'Política de Cancelación y Reembolso' },
    body: {
      en: [
        'Standard scheduled appointments may be rescheduled or cancelled without penalty at least 4 hours prior to the confirmed time window.',
        'For 24/7 mobile dispatch requests, once a certified collector has been dispatched en route to your Omaha or Nebraska location, dispatch and mileage fees are non-refundable.',
        'Completed specimen collections transmitted for laboratory processing are non-refundable.',
      ],
      es: [
        'Las citas estándar pueden reprogramarse sin cargo con al menos 4 horas de anticipación.',
        'Una vez despachado el recolector móvil 24/7, la tarifa de traslado no es reembolsable.',
      ],
    },
  },
  security: {
    title: { en: 'Confidentiality & Data Security', es: 'Confidencialidad y Seguridad de Datos' },
    body: {
      en: [
        'The ClearPoint Client Portal enforces SSL/TLS encrypted transmission, multi-factor authentication workflows, and activity audit logging for every report access event.',
        'Corporate accounts support separated user permissions so HR administrators only view records authorized for their specific division.',
        'SMS and email status notifications confirm collection milestones without exposing sensitive test outcomes in plain-text messages.',
      ],
      es: [
        'El Portal de ClearPoint utiliza cifrado SSL/TLS, autenticación multifactor y registro de auditoría.',
        'Las notificaciones por SMS o correo no exponen resultados confidenciales en texto plano.',
      ],
    },
  },
};

export const PolicyModal: React.FC<PolicyModalProps> = ({ policy, lang, onClose }) => {
  if (!policy) return null;
  const content = POLICY_CONTENT[policy];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4" role="dialog" aria-modal="true">
      <div className="bg-white w-full max-w-lg border border-zinc-200 shadow-2xl">
        <div className="px-6 py-4 bg-zinc-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            <h2 className="font-display text-base font-bold">{content.title[lang]}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
            aria-label="Close policy dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-3 text-sm text-zinc-700 leading-relaxed">
          {content.body[lang].map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <div className="px-6 py-4 border-t border-zinc-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
          >
            {lang === 'en' ? 'Close' : 'Cerrar'}
          </button>
        </div>
      </div>
    </div>
  );
};

export type Language = 'en' | 'es';

export type PageView =
  | 'home'
  | 'about'
  | 'services'
  | 'corporate'
  | 'industries'
  | 'pricing'
  | 'mobile'
  | 'portal'
  | 'contact';

export interface TestingService {
  id: string;
  code: string;
  category: 'drug-alcohol' | 'dna-biometrics' | 'employer-compliance';
  title: { en: string; es: string };
  shortDesc: { en: string; es: string };
  fullDesc: { en: string; es: string };
  turnaround: { en: string; es: string };
  deliveryMode: { en: string; es: string };
  price: number;
  image?: string;
  features: { en: string[]; es: string[] };
}

export interface PricingPackage {
  id: string;
  name: { en: string; es: string };
  audience: { en: string; es: string };
  price: number;
  billing: 'one-time' | 'monthly';
  highlighted?: boolean;
  description: { en: string; es: string };
  includedItems: { en: string[]; es: string[] };
}

export interface CorporateSolution {
  id: string;
  title: { en: string; es: string };
  summary: { en: string; es: string };
  deliverables: { en: string[]; es: string[] };
}

export interface IndustryItem {
  id: string;
  name: { en: string; es: string };
  focus: { en: string; es: string };
  recommendedPrograms: { en: string[]; es: string[] };
}

export interface ScreeningOrder {
  id: string;
  donorOrEmployee: string;
  company: string;
  serviceName: string;
  mode: 'Mobile 24/7' | 'On-Site' | 'In-Clinic';
  scheduledAt: string;
  location: string;
  status: 'Scheduled' | 'Specimen Collected' | 'In Lab Analysis' | 'Authorized Report Ready';
  amount: number;
  paymentStatus: 'Paid' | 'Invoiced' | 'Subscription';
  reportSummary?: string;
}

export interface MobileDispatchRequest {
  id: string;
  requesterName: string;
  organization: string;
  phone: string;
  address: string;
  urgency: 'Urgent After-Hours' | 'Same-Day Mobile' | 'Scheduled On-Site';
  serviceType: string;
  requestedTime: string;
  status: 'New Request' | 'Collector Assigned' | 'Completed';
}

export const GENERATED_IMAGES = {
  heroLab: '/src/assets/images/hero_clearpoint_lab_1795815789352.jpg',
  mobileUnit: '/src/assets/images/mobile_testing_unit_1795815789444.jpg',
  dotScreening: '/src/assets/images/dot_drug_screening_1795815789444.jpg',
  dnaLab: '/src/assets/images/dna_specimen_analysis_1795815789803.jpg',
  fingerprinting: '/src/assets/images/fingerprinting_compliance_1795815789691.jpg',
  omahaFacility: '/src/assets/images/about_omaha_facility_1795815791189.jpg',
};

export const INITIAL_SERVICES: TestingService[] = [
  {
    id: 'dot-drug-alcohol',
    code: '01',
    category: 'drug-alcohol',
    title: {
      en: 'DOT Drug & Alcohol Testing',
      es: 'Pruebas DOT de Drogas y Alcohol',
    },
    shortDesc: {
      en: 'Federal 49 CFR Part 40 compliant urine drug panels and evidential breath alcohol testing for regulated fleets.',
      es: 'Paneles federales 49 CFR Parte 40 y pruebas de aliento de alcohol para flotas reguladas.',
    },
    fullDesc: {
      en: 'Structured specimen collection for FMCSA, FAA, FTA, PHMSA, and USCG regulated employers. Includes pre-employment, random, post-accident, reasonable suspicion, and return-to-duty collections.',
      es: 'Recolección estructurada para empleadores regulados por FMCSA, FAA, FTA, PHMSA y USCG. Incluye preempleo, aleatorio, post-accidente y retorno al servicio.',
    },
    turnaround: { en: '24–48 Hours Lab MRO', es: '24–48 Horas MRO' },
    deliveryMode: { en: '24/7 Mobile & On-Site', es: 'Móvil 24/7 y En Sitio' },
    price: 75,
    image: GENERATED_IMAGES.dotScreening,
    features: {
      en: [
        'Federal Chain-of-Custody (CCF) documentation',
        'Post-accident & reasonable suspicion 24/7 dispatch',
        'Electronic CCF integration & MRO review workflow',
      ],
      es: [
        'Documentación federal de Cadena de Custodia (CCF)',
        'Despacho 24/7 post-accidente y sospecha razonable',
        'Flujo electrónico CCF y revisión MRO',
      ],
    },
  },
  {
    id: 'non-dot-drug-alcohol',
    code: '02',
    category: 'drug-alcohol',
    title: {
      en: 'Non-DOT Drug & Alcohol Testing',
      es: 'Pruebas No-DOT de Drogas y Alcohol',
    },
    shortDesc: {
      en: 'Flexible 5, 10, and 12-panel workplace, court-ordered, and personal drug & alcohol screening.',
      es: 'Paneles flexibles de 5, 10 y 12 drogas para empleadores, tribunales y uso personal.',
    },
    fullDesc: {
      en: 'Customizable urine, oral fluid, and hair follicle screening programs tailored for corporate HR policies, staffing agencies, legal proceedings, and private individuals.',
      es: 'Programas personalizables de orina, fluido oral y folículo piloso para empresas, agencias de empleo, procesos legales y particulares.',
    },
    turnaround: { en: 'Same Day to 48 Hours', es: 'Mismo Día a 48 Horas' },
    deliveryMode: { en: 'Mobile, On-Site & Office', es: 'Móvil, En Sitio y Oficina' },
    price: 65,
    features: {
      en: [
        '5-panel, 10-panel, and expanded opiate options',
        'Observed & court-ordered collection protocols',
        'Breath alcohol & EtG alcohol screening',
      ],
      es: [
        'Opciones de 5, 10 paneles y opiáceos ampliados',
        'Protocolos observados y ordenados por tribunal',
        'Detección de alcohol en aliento y EtG',
      ],
    },
  },
  {
    id: 'rapid-drug-testing',
    code: '03',
    category: 'drug-alcohol',
    title: {
      en: 'Rapid Drug Testing',
      es: 'Pruebas Rápidas de Drogas',
    },
    shortDesc: {
      en: 'Point-of-collection rapid screening delivering preliminary negative results within minutes on-site.',
      es: 'Detección rápida en el punto de recolección con resultados preliminares en minutos.',
    },
    fullDesc: {
      en: 'Accelerate hiring decisions and immediate workplace safety clearance with instant multi-panel cups and oral swab screens, paired with automatic lab confirmation when required.',
      es: 'Acelere contrataciones y seguridad laboral con pruebas instantáneas multipanel y confirmación automática de laboratorio cuando sea necesario.',
    },
    turnaround: { en: '15 Minutes Preliminary', es: '15 Minutos Preliminar' },
    deliveryMode: { en: 'On-Site & 24/7 Mobile', es: 'En Sitio y Móvil 24/7' },
    price: 55,
    features: {
      en: [
        'Immediate digital clearance notice in Client Portal',
        'Available for high-volume staffing & job fairs',
        'Confirmatory GC-MS / LC-MS/MS reflex pathway',
      ],
      es: [
        'Aviso digital inmediato en el Portal del Cliente',
        'Disponible para ferias de empleo y contrataciones masivas',
        'Confirmación de laboratorio GC-MS / LC-MS/MS',
      ],
    },
  },
  {
    id: 'dna-paternity-testing',
    code: '04',
    category: 'dna-biometrics',
    title: {
      en: 'DNA & Paternity Testing',
      es: 'Pruebas de ADN y Paternidad',
    },
    shortDesc: {
      en: 'Confidential legal chain-of-custody and informational DNA specimen collection via painless buccal swab.',
      es: 'Recolección confidencial de ADN legal con cadena de custodia o informativa mediante hisopo bucal.',
    },
    fullDesc: {
      en: 'Private informational testing and court-admissible DNA relationship testing for paternity, maternity, siblingship, immigration, and legal documentation.',
      es: 'Pruebas privadas informativas y de ADN admisibles en tribunales para paternidad, maternidad, hermandad, inmigración y documentación legal.',
    },
    turnaround: { en: '3–5 Business Days', es: '3–5 Días Hábiles' },
    deliveryMode: { en: 'Private Mobile & Office', es: 'Móvil Privado y Oficina' },
    price: 195,
    image: GENERATED_IMAGES.dnaLab,
    features: {
      en: [
        'Legal Chain-of-Custody & ID verification',
        'Discreet mobile home or attorney-office collection',
        'Multi-party split location scheduling',
      ],
      es: [
        'Cadena de Custodia legal y verificación de identidad',
        'Recolección discreta a domicilio o en despacho legal',
        'Programación en ubicaciones separadas para participantes',
      ],
    },
  },
  {
    id: 'fingerprinting-services',
    code: '05',
    category: 'dna-biometrics',
    title: {
      en: 'Fingerprinting Services',
      es: 'Servicios de Huellas Dactilares',
    },
    shortDesc: {
      en: 'Digital live-scan and ink FD-258 fingerprinting for licensing, employment, and federal clearances.',
      es: 'Toma digital Live-Scan y tarjetas FD-258 para licencias, empleo y autorizaciones federales.',
    },
    fullDesc: {
      en: 'High-accuracy biometric capture for healthcare professionals, educators, childcare staff, financial licensing, concealed carry, and corporate onboarding.',
      es: 'Captura biométrica de alta precisión para personal de salud, educación, cuidado infantil, licencias financieras y contratación corporativa.',
    },
    turnaround: { en: 'Same-Day Capture', es: 'Captura el Mismo Día' },
    deliveryMode: { en: 'Mobile Unit & On-Site', es: 'Unidad Móvil y En Sitio' },
    price: 50,
    image: GENERATED_IMAGES.fingerprinting,
    features: {
      en: [
        'Digital Live-Scan & standard FD-258 ink cards',
        'Group on-site enrollment for corporate teams',
        'Quality check verification before submission',
      ],
      es: [
        'Live-Scan digital y tarjetas estándar FD-258',
        'Sesiones grupales en sitio para equipos corporativos',
        'Control de calidad biométrica previo al envío',
      ],
    },
  },
  {
    id: 'background-checks',
    code: '06',
    category: 'employer-compliance',
    title: {
      en: 'Background Checks',
      es: 'Verificación de Antecedentes',
    },
    shortDesc: {
      en: 'Comprehensive employment, criminal history, MVR driving records, and credential verifications.',
      es: 'Verificación integral de historial laboral, antecedentes penales, MVR y credenciales.',
    },
    fullDesc: {
      en: 'Streamlined pre-hire and ongoing workforce screening integrating county, state, and national criminal searches, Motor Vehicle Records (MVR), and employment verification.',
      es: 'Evaluación preempleo y continua con búsquedas penales estatales y nacionales, registros de conducción (MVR) y verificación laboral.',
    },
    turnaround: { en: '24–72 Hours', es: '24–72 Horas' },
    deliveryMode: { en: 'Digital Portal Workflow', es: 'Portal Digital Seguro' },
    price: 49,
    features: {
      en: [
        'Electronic applicant consent & disclosure forms',
        'County, state, and federal criminal record checks',
        'MVR driving history & license status checks',
      ],
      es: [
        'Formularios digitales de consentimiento del solicitante',
        'Búsquedas penales a nivel condado, estatal y federal',
        'Historial de conducción MVR y vigencia de licencia',
      ],
    },
  },
  {
    id: 'employer-screening-compliance',
    code: '07',
    category: 'employer-compliance',
    title: {
      en: 'Employer Screening & Compliance',
      es: 'Cumplimiento y Evaluación Laboral',
    },
    shortDesc: {
      en: 'End-to-end workplace drug-free policy administration, random pools, and audit-ready reporting.',
      es: 'Administración integral de políticas laborales, grupos aleatorios y reportes listos para auditoría.',
    },
    fullDesc: {
      en: 'Managed compliance programs uniting DOT/Non-DOT testing, background screening, random pool selection, and centralized client portal recordkeeping for organizations of every size.',
      es: 'Programas gestionados que unifican pruebas DOT/No-DOT, antecedentes, selección aleatoria y archivos centralizados en el portal.',
    },
    turnaround: { en: 'Continuous Program', es: 'Programa Continuo' },
    deliveryMode: { en: 'Corporate Portal & On-Site', es: 'Portal Corporativo y En Sitio' },
    price: 149,
    image: GENERATED_IMAGES.mobileUnit,
    features: {
      en: [
        'Managed DOT & Non-DOT random selection pools',
        'Multi-location corporate account permissions',
        'Automated compliance & renewal alerts',
      ],
      es: [
        'Gestión de grupos aleatorios DOT y No-DOT',
        'Permisos corporativos para múltiples sedes',
        'Alertas automáticas de cumplimiento y renovación',
      ],
    },
  },
];

export const CORPORATE_SOLUTIONS: CorporateSolution[] = [
  {
    id: 'corporate-accounts',
    title: { en: 'Corporate Business Accounts', es: 'Cuentas Corporativas Empresariales' },
    summary: {
      en: 'Dedicated enterprise billing, multi-user permissions, and consolidated monthly invoicing for Omaha & regional employers.',
      es: 'Facturación empresarial consolidada, permisos multiusuario y gestión mensual para empleadores.',
    },
    deliverables: {
      en: ['Consolidated ACH & Stripe invoicing', 'Department-level user permissions', 'Dedicated account coordination'],
      es: ['Facturación consolidada ACH y Stripe', 'Permisos por departamento', 'Coordinación dedicada'],
    },
  },
  {
    id: 'dot-consortium',
    title: { en: 'DOT Consortium & Random Testing Programs', es: 'Consorcio DOT y Programas Aleatorios' },
    summary: {
      en: 'Turnkey annual FMCSA & DOT random pool management with quarterly selection notices and audit documentation.',
      es: 'Gestión integral anual de grupos aleatorios FMCSA y DOT con notificaciones trimestrales y soporte de auditoría.',
    },
    deliverables: {
      en: ['Quarterly random selection rosters', 'Enrollment & annual compliance certificates', '24/7 post-accident dispatch priority'],
      es: ['Listas trimestrales de selección aleatoria', 'Certificados de inscripción anual', 'Prioridad 24/7 post-accidente'],
    },
  },
  {
    id: 'employee-packages',
    title: { en: 'Employee Screening Packages', es: 'Paquetes de Evaluación para Empleados' },
    summary: {
      en: 'Combined pre-employment bundles uniting drug testing, fingerprinting, and background checks in one authorization.',
      es: 'Paquetes combinados de preempleo con prueba de drogas, huellas dactilares y antecedentes en una sola orden.',
    },
    deliverables: {
      en: ['Single electronic donor invitation', 'Real-time progress tracking', 'Unified candidate clearance summary'],
      es: ['Invitación electrónica única al candidato', 'Seguimiento en tiempo real', 'Resumen unificado de aprobación'],
    },
  },
  {
    id: 'recurring-subscriptions',
    title: { en: 'Recurring Services & Subscriptions', es: 'Servicios Recurrentes y Suscripciones' },
    summary: {
      en: 'Automated monthly testing allocations, scheduled on-site sweeps, and recurring compliance monitoring.',
      es: 'Asignaciones mensuales automatizadas, visitas programadas en sitio y monitoreo continuo de cumplimiento.',
    },
    deliverables: {
      en: ['Automated recurring billing via Stripe/ACH', 'Scheduled on-site collection days', 'Flexible seat & test volume adjustments'],
      es: ['Cobro recurrente automático vía Stripe/ACH', 'Días programados en sitio', 'Ajuste flexible de volumen'],
    },
  },
  {
    id: 'government-contracting',
    title: { en: 'Government & Federal Contracting', es: 'Contratación Gubernamental y Federal' },
    summary: {
      en: 'Scalable, privacy-hardened specimen collection and screening infrastructure structured for municipal, state, and federal RFP execution.',
      es: 'Infraestructura escalable y confidencial preparada para contratos municipales, estatales y federales.',
    },
    deliverables: {
      en: ['Strict chain-of-custody audit trails', 'Role-based data access & encryption', 'Multi-site Nebraska & regional coverage'],
      es: ['Trazabilidad estricta de cadena de custodia', 'Acceso cifrado por roles', 'Cobertura regional en Nebraska'],
    },
  },
  {
    id: 'corporate-quote',
    title: { en: 'Custom Corporate Quotes & RFPs', es: 'Cotizaciones Corporativas y Licitaciones' },
    summary: {
      en: 'Volume-tiered pricing proposals tailored to workforce headcount, shift schedules, and multi-site compliance needs.',
      es: 'Propuestas tarifarias por volumen adaptadas a turnos laborales y múltiples sedes.',
    },
    deliverables: {
      en: ['Volume rate schedules', '24/7 mobile dispatch SLA options', 'Fast proposal turnaround'],
      es: ['Tarifas escalonadas por volumen', 'Opciones SLA de despacho 24/7', 'Respuesta rápida de propuesta'],
    },
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'transportation',
    name: { en: 'Transportation & Trucking', es: 'Transporte y Carga' },
    focus: {
      en: 'FMCSA DOT drug/alcohol compliance, random consortiums, and 24/7 roadside or terminal post-accident testing.',
      es: 'Cumplimiento FMCSA DOT, consorcios aleatorios y pruebas post-accidente 24/7 en terminal o ruta.',
    },
    recommendedPrograms: {
      en: ['DOT 5-Panel & Breath Alcohol', 'Random Consortium Enrollment', '24/7 Post-Accident Mobile Unit'],
      es: ['Panel DOT 5 y Alcohol en Aliento', 'Inscripción a Consorcio Aleatorio', 'Unidad Móvil 24/7 Post-Accidente'],
    },
  },
  {
    id: 'construction',
    name: { en: 'Construction & Manufacturing', es: 'Construcción y Manufactura' },
    focus: {
      en: 'Jobsite safety screening, rapid pre-access drug tests, post-incident dispatch, and shift-flexible mobile visits.',
      es: 'Seguridad en obra, pruebas rápidas previas al ingreso, despacho post-incidente y visitas por turno.',
    },
    recommendedPrograms: {
      en: ['Rapid 10-Panel On-Site', 'Post-Incident Mobile Response', 'Pre-Employment Background Checks'],
      es: ['Panel Rápido 10 En Sitio', 'Respuesta Móvil Post-Incidente', 'Antecedentes Preempleo'],
    },
  },
  {
    id: 'healthcare',
    name: { en: 'Healthcare & Nursing Agencies', es: 'Salud y Agencias de Enfermería' },
    focus: {
      en: 'Expanded healthcare drug panels, credential background checks, and live-scan fingerprinting for clinical staff.',
      es: 'Paneles ampliados para salud, verificación de credenciales y huellas digitales para personal clínico.',
    },
    recommendedPrograms: {
      en: ['10/12-Panel Healthcare Screen', 'Live-Scan Fingerprinting', 'License & Background Verification'],
      es: ['Panel Salud 10/12 Drogas', 'Huellas Live-Scan', 'Verificación de Licencia y Antecedentes'],
    },
  },
  {
    id: 'staffing',
    name: { en: 'Staffing & Employment Agencies', es: 'Agencias de Empleo y Staffing' },
    focus: {
      en: 'High-volume same-day rapid screening and candidate clearance packages to accelerate job placement.',
      es: 'Pruebas rápidas de alto volumen el mismo día y paquetes integrales para agilizar contrataciones.',
    },
    recommendedPrograms: {
      en: ['Rapid Candidate Screening', 'Pre-Hire Background Bundles', 'Corporate Portal Batch Ordering'],
      es: ['Detección Rápida de Candidatos', 'Paquetes Precontratación', 'Órdenes por Lote en Portal'],
    },
  },
  {
    id: 'government',
    name: { en: 'Government & Federal Contractors', es: 'Gobierno y Contratistas Federales' },
    focus: {
      en: 'Contract-ready drug-free workplace testing, security fingerprinting, and auditable compliance reporting.',
      es: 'Programas libres de drogas listos para contrato, huellas de seguridad y reportes auditables.',
    },
    recommendedPrograms: {
      en: ['Federal & State Panel Testing', 'FD-258 & Biometric Fingerprinting', 'Centralized Audit Documentation'],
      es: ['Pruebas Federales y Estatales', 'Huellas FD-258 y Biométricas', 'Documentación de Auditoría'],
    },
  },
  {
    id: 'courts',
    name: { en: 'Courts & Probation Departments', es: 'Tribunales y Libertad Condicional' },
    focus: {
      en: 'Observed court-ordered drug/EtG screening and legal chain-of-custody DNA paternity collections.',
      es: 'Pruebas observadas ordenadas por tribunal, EtG y recolección legal de ADN con cadena de custodia.',
    },
    recommendedPrograms: {
      en: ['Court-Ordered Observed Urine/EtG', 'Legal Chain-of-Custody DNA', 'Certified Specimen Documentation'],
      es: ['Orina/EtG Observada Judicial', 'ADN Legal con Cadena de Custodia', 'Documentación Certificada'],
    },
  },
  {
    id: 'education',
    name: { en: 'Education & Childcare', es: 'Educación y Cuidado Infantil' },
    focus: {
      en: 'Background screening and fingerprinting compliance for school districts, faculty, and childcare providers.',
      es: 'Verificación de antecedentes y huellas dactilares para escuelas, docentes y centros infantiles.',
    },
    recommendedPrograms: {
      en: ['Educator Fingerprinting', 'Comprehensive Background Checks', 'Pre-Employment Drug Screening'],
      es: ['Huellas para Educadores', 'Antecedentes Integrales', 'Pruebas de Drogas Preempleo'],
    },
  },
  {
    id: 'corporate',
    name: { en: 'Corporate Businesses', es: 'Empresas Corporativas' },
    focus: {
      en: 'Executive and multi-department onboarding packages with recurring billing and centralized HR portal access.',
      es: 'Paquetes de incorporación multi-departamento con facturación recurrente y portal para Recursos Humanos.',
    },
    recommendedPrograms: {
      en: ['Non-DOT Workplace Testing', 'Criminal & Employment Checks', 'Monthly Subscription Programs'],
      es: ['Pruebas Laborales No-DOT', 'Antecedentes Penales y Laborales', 'Suscripciones Mensuales'],
    },
  },
  {
    id: 'individuals',
    name: { en: 'Individuals & Families', es: 'Individuos y Familias' },
    focus: {
      en: 'Private, confidential drug testing and discreet paternity or relationship DNA collection with fast scheduling.',
      es: 'Pruebas privadas confidenciales de drogas y recolección discreta de ADN con citas rápidas.',
    },
    recommendedPrograms: {
      en: ['Confidential Personal Drug Screen', 'Informational or Legal DNA', 'Private Mobile Home Visits'],
      es: ['Prueba Personal Confidencial', 'ADN Informativo o Legal', 'Visitas Móviles Privadas'],
    },
  },
];

export const INITIAL_PRICING: PricingPackage[] = [
  {
    id: 'pkg-individual-screen',
    name: { en: 'Standard Individual Screen', es: 'Prueba Individual Estándar' },
    audience: { en: 'For Individuals & Pre-Hire', es: 'Para Individuos y Preempleo' },
    price: 65,
    billing: 'one-time',
    description: {
      en: 'Single 5-panel or 10-panel Non-DOT drug screen or rapid test with digital portal result delivery.',
      es: 'Prueba individual No-DOT de 5 o 10 paneles con entrega digital segura en portal.',
    },
    includedItems: {
      en: [
        'Certified specimen collection (Clinic or scheduled slot)',
        'Digital chain-of-custody & consent',
        'Encrypted Client Portal result access',
        'Optional mobile dispatch add-on in Omaha',
      ],
      es: [
        'Recolección certificada de muestra',
        'Cadena de custodia y consentimiento digital',
        'Acceso cifrado a resultados en el Portal',
        'Opción de despacho móvil en Omaha',
      ],
    },
  },
  {
    id: 'pkg-employer-pro',
    name: { en: 'Employer Compliance Plan', es: 'Plan Cumplimiento Empresarial' },
    audience: { en: 'For Scaling Businesses & Fleets', es: 'Para Empresas y Flotas en Crecimiento' },
    price: 249,
    billing: 'monthly',
    highlighted: true,
    description: {
      en: 'Monthly corporate subscription covering DOT/Non-DOT random pool administration, portal access, and priority dispatch.',
      es: 'Suscripción mensual corporativa con gestión aleatoria DOT/No-DOT, portal y prioridad de despacho.',
    },
    includedItems: {
      en: [
        'Up to 4 scheduled drug or rapid screens/month',
        'DOT Consortium random pool administration',
        'Multi-user Corporate Portal & batch orders',
        'Priority 24/7 mobile response rates',
      ],
      es: [
        'Hasta 4 pruebas programadas al mes',
        'Administración de grupo aleatorio DOT',
        'Portal Corporativo multiusuario y órdenes por lote',
        'Tarifas prioritarias de respuesta móvil 24/7',
      ],
    },
  },
  {
    id: 'pkg-onboarding-bundle',
    name: { en: 'Complete Onboarding Bundle', es: 'Paquete Completo de Contratación' },
    audience: { en: 'For Healthcare, Staffing & Gov', es: 'Para Salud, Staffing y Gobierno' },
    price: 139,
    billing: 'one-time',
    description: {
      en: 'All-in-one pre-employment screening combining 10-panel drug screen, fingerprinting, and background check.',
      es: 'Evaluación preempleo todo en uno: panel de 10 drogas, huellas dactilares y antecedentes.',
    },
    includedItems: {
      en: [
        '10-Panel Non-DOT or Rapid Drug Screen',
        'Live-Scan or FD-258 Fingerprinting',
        'County & National Background Check',
        'Unified HR clearance certificate',
      ],
      es: [
        'Panel de 10 Drogas No-DOT o Rápido',
        'Huellas Live-Scan o tarjeta FD-258',
        'Verificación de Antecedentes Condado/Nacional',
        'Certificado unificado de aprobación RR.HH.',
      ],
    },
  },
];

export const OMAHA_SERVICE_AREAS = [
  'Omaha Metro & Downtown',
  'West Omaha & Elkhorn',
  'Bellevue & Offutt Corridor',
  'Papillion & La Vista',
  'Ralston & Millard',
  'Lincoln & I-80 Corridor',
  'Council Bluffs, IA',
  'Fremont & Blair',
];

export const FAQS = [
  {
    q: {
      en: 'How fast can ClearPoint dispatch a 24/7 mobile collector in Omaha?',
      es: '¿Qué tan rápido puede ClearPoint enviar un recolector móvil 24/7 en Omaha?',
    },
    a: {
      en: 'For urgent post-accident, reasonable suspicion, or emergency after-hours requests across the Omaha metro area, our mobile team targets rapid dispatch confirmation immediately upon receiving your location and authorization.',
      es: 'Para solicitudes urgentes post-accidente, sospecha razonable o fuera de horario en el área metropolitana de Omaha, nuestro equipo móvil confirma el despacho inmediato al recibir su ubicación y autorización.',
    },
  },
  {
    q: {
      en: 'Do you support both DOT-regulated and Non-DOT workplace programs?',
      es: '¿Ofrecen programas tanto regulados por el DOT como No-DOT?',
    },
    a: {
      en: 'Yes. We conduct federal 49 CFR Part 40 DOT urine drug and breath alcohol collections alongside customizable Non-DOT 5, 10, and 12-panel workplace, court-ordered, and individual screening programs.',
      es: 'Sí. Realizamos recolecciones federales 49 CFR Parte 40 DOT de orina y alcohol en aliento, además de programas personalizables No-DOT de 5, 10 y 12 paneles.',
    },
  },
  {
    q: {
      en: 'How do corporate clients order employee tests and access reports?',
      es: '¿Cómo ordenan pruebas y acceden a reportes los clientes corporativos?',
    },
    a: {
      en: 'Authorized HR and safety managers log into the encrypted ClearPoint Client Portal to submit single or batch employee screening requests, track live specimen status, download authorized compliance reports, and manage Stripe or ACH billing.',
      es: 'Los gerentes autorizados ingresan al Portal cifrado de ClearPoint para enviar órdenes individuales o por lote, rastrear el estado de muestras, descargar reportes y gestionar pagos por Stripe o ACH.',
    },
  },
  {
    q: {
      en: 'Are DNA paternity and personal drug tests kept strictly confidential?',
      es: '¿Se mantienen estrictamente confidenciales las pruebas de ADN y drogas personales?',
    },
    a: {
      en: 'Yes. ClearPoint enforces role-based access permissions, encrypted transmission, and strict privacy controls. Confidential test results are never displayed publicly and are accessible only to authorized account holders.',
      es: 'Sí. ClearPoint aplica permisos por rol, transmisión cifrada y controles estrictos de privacidad. Los resultados nunca se muestran públicamente y solo son accesibles para titulares autorizados.',
    },
  },
];

export const INITIAL_ORDERS: ScreeningOrder[] = [
  {
    id: 'CP-2026-4108',
    donorOrEmployee: 'Marcus Vance',
    company: 'Midwest Freight Logistics LLC',
    serviceName: 'DOT Drug & Alcohol Testing',
    mode: 'Mobile 24/7',
    scheduledAt: '2026-11-27 08:30 AM',
    location: '14200 Industrial Rd, Omaha, NE',
    status: 'Authorized Report Ready',
    amount: 75,
    paymentStatus: 'Subscription',
    reportSummary: 'Negative / Verified by MRO · CCF #8849201',
  },
  {
    id: 'CP-2026-4114',
    donorOrEmployee: 'Elena Morales',
    company: 'Heartland Staffing Group',
    serviceName: 'Complete Onboarding Bundle',
    mode: 'On-Site',
    scheduledAt: '2026-11-27 11:15 AM',
    location: '7202 Giles Rd, La Vista, NE',
    status: 'In Lab Analysis',
    amount: 139,
    paymentStatus: 'Paid',
  },
  {
    id: 'CP-2026-4121',
    donorOrEmployee: 'Derrick Holloway',
    company: 'Prairie View Construction',
    serviceName: 'Rapid Drug Testing',
    mode: 'On-Site',
    scheduledAt: '2026-11-28 09:00 AM',
    location: '3910 Dodge St, Omaha, NE',
    status: 'Scheduled',
    amount: 55,
    paymentStatus: 'Invoiced',
  },
];

export const INITIAL_MOBILE_DISPATCHES: MobileDispatchRequest[] = [
  {
    id: 'DSP-901',
    requesterName: 'Jordan K. (Safety Director)',
    organization: 'Platte River Hauling',
    phone: '(402) 555-0184',
    address: 'I-80 Exit 440 Logistics Yard, Omaha, NE',
    urgency: 'Urgent After-Hours',
    serviceType: 'DOT Post-Accident Drug & Alcohol',
    requestedTime: 'Immediate Dispatch',
    status: 'Collector Assigned',
  },
  {
    id: 'DSP-902',
    requesterName: 'Hannah Reyes',
    organization: 'Beacon Healthcare Staffing',
    phone: '(402) 555-0149',
    address: '8420 West Dodge Rd, Omaha, NE',
    urgency: 'Same-Day Mobile',
    serviceType: 'Fingerprinting & 10-Panel Group (6 Staff)',
    requestedTime: 'Today 2:30 PM',
    status: 'New Request',
  },
];

export const UI_COPY = {
  en: {
    brandName: 'ClearPoint',
    brandFull: 'ClearPoint Lab Testing & Screening Services',
    nav: {
      services: 'Services',
      corporate: 'Corporate',
      pricing: 'Pricing',
      mobile: 'Mobile 24/7',
      portal: 'Client Portal',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Omaha, Nebraska · 24/7 Mobile & On-Site Collections',
      headline: 'Precision Lab Testing & Workforce Screening Built for Compliance.',
      subheadline:
        'ClearPoint Lab Testing & Screening Services delivers confidential DOT and Non-DOT drug testing, rapid screening, DNA collection, fingerprinting, and background checks directly to your workplace or home—day or night.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Request 24/7 Mobile Testing',
      quoteCta: 'Request a Corporate Quote',
    },
    trustStrip: [
      { label: 'Availability', value: '24/7 Dispatch', detail: 'Omaha Metro & Surrounding NE' },
      { label: 'Regulatory', value: 'DOT & Non-DOT', detail: '49 CFR Part 40 Workflows' },
      { label: 'Turnaround', value: '15 Min Rapid', detail: 'Same-Day Digital Clearance' },
      { label: 'Security', value: 'Encrypted Portal', detail: 'Role-Based Report Access' },
    ],
  },
  es: {
    brandName: 'ClearPoint',
    brandFull: 'ClearPoint Lab Testing & Screening Services',
    nav: {
      services: 'Servicios',
      corporate: 'Corporativo',
      pricing: 'Precios',
      mobile: 'Móvil 24/7',
      portal: 'Portal Cliente',
      bookNow: 'Reservar Ahora',
    },
    hero: {
      kicker: 'Omaha, Nebraska · Recolección Móvil 24/7 y En Sitio',
      headline: 'Pruebas de Laboratorio y Evaluación Laboral con Máxima Precisión.',
      subheadline:
        'ClearPoint Lab Testing & Screening Services ofrece pruebas DOT y No-DOT de drogas, detección rápida, ADN, huellas dactilares y verificación de antecedentes directamente en su empresa o domicilio, las 24 horas.',
      primaryCta: 'Agendar Cita',
      secondaryCta: 'Solicitar Servicio Móvil 24/7',
      quoteCta: 'Cotización Corporativa',
    },
    trustStrip: [
      { label: 'Disponibilidad', value: 'Despacho 24/7', detail: 'Omaha Metro y Alrededores' },
      { label: 'Cumplimiento', value: 'DOT y No-DOT', detail: 'Protocolos 49 CFR Parte 40' },
      { label: 'Velocidad', value: '15 Min Rápida', detail: 'Resultados Digitales el Mismo Día' },
      { label: 'Seguridad', value: 'Portal Cifrado', detail: 'Acceso Seguro por Rol' },
    ],
  },
};

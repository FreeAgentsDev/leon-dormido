// Mock data y propuestas del sistema León Dormido FreeAgents (MXN)

// ——— Metrics ———
export interface MetricSnapshot {
  timestamp: string;
  value: number;
}

export interface ProjectMetrics {
  cpu: number;
  ram: number;
  storage: number;
  storageTotal: number;
  bandwidth: number;
  cpuHistory: MetricSnapshot[];
  ramHistory: MetricSnapshot[];
  networkHistory: MetricSnapshot[];
}

export interface DeploymentRecord {
  id: string;
  date: string;
  version: string;
  status: 'exitoso' | 'fallido' | 'en_progreso';
  description: string;
}

export interface Incident {
  id: string;
  date: string;
  type: 'caida' | 'lentitud' | 'error' | 'mantenimiento';
  description: string;
  resolved: boolean;
  resolvedAt?: string;
}

// ——— Project ———
export type ProjectStatus = 'en_marcha' | 'revisando' | 'reiniciando' | 'detenido' | 'actualizando';

export interface Project {
  id: string;
  name: string;
  domain: string;
  status: ProjectStatus;
  plan: 'empresa_conectada' | 'leon_corporativo' | 'enterprise';
  lastDeployment: string;
  usage: 'bajo' | 'medio' | 'alto';
  clientId: string;
  environment: 'produccion' | 'staging';
  uptimePercentage: number;
  lastIncident?: string;
  techStack: string[];
  createdAt: string;
  metrics: ProjectMetrics;
  deploymentHistory: DeploymentRecord[];
  incidents: Incident[];
  teamMembers: string[];
}

// ——— Client ———
export interface Client {
  id: string;
  name: string;
  email: string;
  projects: string[];
  plan: 'empresa_conectada' | 'leon_corporativo' | 'enterprise';
  company: string;
  phone: string;
  avatarColor: string;
  registeredAt: string;
  status: 'activo' | 'inactivo';
  invoices: string[];
}

// ——— Support Request (PQRS) ———
export interface ThreadMessage {
  id: string;
  author: string;
  authorType: 'client' | 'admin';
  message: string;
  createdAt: string;
}

export interface SupportRequest {
  id: string;
  clientId: string;
  projectId: string;
  type: 'peticion' | 'queja' | 'reclamo' | 'sugerencia';
  subject: string;
  message: string;
  status: 'pendiente' | 'en_revision' | 'resuelta' | 'cerrada';
  priority: 'alta' | 'media' | 'baja';
  category: 'tecnico' | 'facturacion' | 'funcionalidad' | 'otro';
  assignedTo?: string;
  createdAt: string;
  resolvedAt?: string;
  thread: ThreadMessage[];
}

// ——— Invoice ———
export interface Invoice {
  id: string;
  clientId: string;
  date: string;
  amount: number;
  concept: string;
  status: 'pagada' | 'pendiente' | 'vencida';
}

// ——— Activity Log ———
export interface ActivityLogEntry {
  id: string;
  projectId?: string;
  clientId?: string;
  action: string;
  type: 'deploy' | 'restart' | 'config' | 'support' | 'billing' | 'incident';
  createdAt: string;
}

// ——— Notification ———
export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

// ——— Team Member ———
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatarColor: string;
}

// ——— Plan ———
export interface Plan {
  id: string;
  name: string;
  price: string;
  priceMxn?: number;
  features: string[];
  capacity: string;
  type: 'cliente' | 'freeagent';
}

// ——— Helpers ———
function generateHistory(baseValue: number, variance: number, points: number): MetricSnapshot[] {
  const seed = baseValue * 100 + variance;
  return Array.from({ length: points }, (_, i) => {
    const pseudoRandom = Math.abs(Math.sin(seed + i * 13.7) * 0.5 + 0.5);
    return {
      timestamp: `${String(i).padStart(2, '0')}:00`,
      value: Math.round(Math.min(100, Math.max(0, baseValue + (pseudoRandom - 0.5) * variance * 2))),
    };
  });
}

function generateNetworkHistory(baseValue: number, variance: number, points: number): MetricSnapshot[] {
  const seed = baseValue * 50 + variance;
  return Array.from({ length: points }, (_, i) => {
    const pseudoRandom = Math.abs(Math.sin(seed + i * 7.3) * 0.5 + 0.5);
    return {
      timestamp: `${String(i).padStart(2, '0')}:00`,
      value: Math.round(Math.max(0, baseValue + (pseudoRandom - 0.5) * variance * 2)),
    };
  });
}

// ——— Comisiones y monetización (MXN) ———
export const COMISIONES = {
  cliente: { min: 5, max: 10, descripcion: '% sobre valor final (opcional, solo con soporte/garantía)' },
  freeagent: { estandar: 15, profesional: 12, elite: 10, descripcion: '% sobre pago recibido' },
} as const;

// ——— Add-ons (MXN) ———
export const ADDONS = {
  certificacion_habilidad: 350,
  proyecto_destacado_semana: 500,
  consultoria_hora: 1500,
  consultoria_proyecto_desde: 15000,
} as const;

// ——— Planes para Clientes / Empresas (MXN/mes) ———
export const mockPlansClientes: Plan[] = [
  {
    id: 'empresa_conectada',
    name: 'Empresa Conectada',
    price: '$999 MXN/mes',
    priceMxn: 999,
    type: 'cliente',
    features: [
      'Publicación ilimitada de proyectos',
      'Acceso a base amplia de Freeagents',
      'Herramientas de colaboración y gestión de equipos',
      'Asistencia para encontrar el Freeagent adecuado',
    ],
    capacity: 'Ideal para equipos y empresas en crecimiento',
  },
  {
    id: 'leon_corporativo',
    name: 'León Corporativo',
    price: '$2,999 MXN/mes',
    priceMxn: 2999,
    type: 'cliente',
    features: [
      'Todo lo de Empresa Conectada',
      'Gestor de cuentas dedicado',
      'Acceso prioritario a Freeagents León de Élite',
      'Informes y análisis de proyectos personalizados',
      'Facturación consolidada y pagos flexibles',
    ],
    capacity: 'Para empresas que exigen máximo nivel',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Personalizado',
    type: 'cliente',
    features: [
      'Solución a medida',
      'Soporte 24/7 y SLA garantizado',
      'Integraciones y APIs dedicadas',
    ],
    capacity: 'Grandes volúmenes y necesidades específicas',
  },
];

// ——— Planes para Freeagents (MXN/mes) ———
export const mockPlansFreeagents: Plan[] = [
  {
    id: 'agente_basico',
    name: 'Agente Básico',
    price: 'Gratis',
    priceMxn: 0,
    type: 'freeagent',
    features: [
      'Perfil estándar',
      'Hasta 5 aplicaciones a proyectos al mes',
      'Comisión estándar (15%) por proyecto',
    ],
    capacity: 'Para comenzar como Freeagent',
  },
  {
    id: 'agente_profesional',
    name: 'Agente Profesional',
    price: '$249 MXN/mes',
    priceMxn: 249,
    type: 'freeagent',
    features: [
      'Perfil destacado en búsquedas',
      'Aplicaciones ilimitadas',
      'Comisión reducida (12%) por proyecto',
      'Analíticas básicas de perfil',
      'Soporte prioritario',
    ],
    capacity: 'Para profesionales que buscan más proyectos',
  },
  {
    id: 'leon_elite',
    name: 'León de Élite',
    price: '$699 MXN/mes',
    priceMxn: 699,
    type: 'freeagent',
    features: [
      'Insignia premium verificada',
      'Invitaciones a proyectos de alto valor',
      'Comisión reducida (10%) por proyecto',
      'Analíticas avanzadas de mercado',
      'Herramientas de gestión de proyectos',
      'Mentoría y capacitaciones exclusivas',
    ],
    capacity: 'Máximo nivel para Freeagents',
  },
];

// Compatibilidad: planes unificados (clientes) para vistas actuales
export const mockPlans: Plan[] = mockPlansClientes;

// ——— Team Members ———
export const mockTeamMembers: TeamMember[] = [
  { id: 'tm1', name: 'Carlos Méndez', role: 'Project Manager', email: 'carlos@freeagents.co', avatarColor: '#D4AF37' },
  { id: 'tm2', name: 'Laura Gutiérrez', role: 'Desarrolladora Senior', email: 'laura@freeagents.co', avatarColor: '#3B82F6' },
  { id: 'tm3', name: 'Andrés Rojas', role: 'DevOps', email: 'andres@freeagents.co', avatarColor: '#22C55E' },
  { id: 'tm4', name: 'Valentina Torres', role: 'Soporte al Cliente', email: 'valentina@freeagents.co', avatarColor: '#F59E0B' },
];

// ——— Mock Projects (8) ———
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'BC Noticias',
    domain: 'bcnoticias.com.co',
    status: 'en_marcha',
    plan: 'leon_corporativo',
    lastDeployment: 'Hace 2 horas',
    usage: 'medio',
    clientId: '1',
    environment: 'produccion',
    uptimePercentage: 99.95,
    techStack: ['Next.js', 'PostgreSQL', 'Vercel'],
    createdAt: '2024-06-15',
    metrics: {
      cpu: 45,
      ram: 62,
      storage: 6.5,
      storageTotal: 20,
      bandwidth: 120,
      cpuHistory: generateHistory(45, 30, 24),
      ramHistory: generateHistory(62, 20, 24),
      networkHistory: generateNetworkHistory(120, 80, 24),
    },
    deploymentHistory: [
      { id: 'd1', date: '2026-02-14 10:30', version: 'v2.4.1', status: 'exitoso', description: 'Corrección de estilos en móvil' },
      { id: 'd2', date: '2026-02-12 15:00', version: 'v2.4.0', status: 'exitoso', description: 'Nuevo módulo de suscripciones' },
      { id: 'd3', date: '2026-02-10 09:15', version: 'v2.3.9', status: 'fallido', description: 'Intento de integración con API de pagos' },
      { id: 'd4', date: '2026-02-08 14:00', version: 'v2.3.8', status: 'exitoso', description: 'Optimización de imágenes' },
      { id: 'd5', date: '2026-02-05 11:00', version: 'v2.3.7', status: 'exitoso', description: 'Mejoras de rendimiento en la página principal' },
    ],
    incidents: [
      { id: 'i1', date: '2026-02-10', type: 'error', description: 'Fallo en la integración de pagos durante despliegue', resolved: true, resolvedAt: '2026-02-10' },
      { id: 'i2', date: '2026-01-28', type: 'lentitud', description: 'Tiempo de carga elevado por pico de tráfico', resolved: true, resolvedAt: '2026-01-28' },
    ],
    teamMembers: ['tm1', 'tm2'],
  },
  {
    id: '2',
    name: 'Landing Startup X',
    domain: 'startupx.com',
    status: 'en_marcha',
    plan: 'empresa_conectada',
    lastDeployment: 'Hace 1 día',
    usage: 'bajo',
    clientId: '2',
    environment: 'produccion',
    uptimePercentage: 100,
    techStack: ['React', 'Tailwind', 'Netlify'],
    createdAt: '2024-09-20',
    metrics: {
      cpu: 12,
      ram: 28,
      storage: 1.2,
      storageTotal: 10,
      bandwidth: 35,
      cpuHistory: generateHistory(12, 15, 24),
      ramHistory: generateHistory(28, 12, 24),
      networkHistory: generateNetworkHistory(35, 25, 24),
    },
    deploymentHistory: [
      { id: 'd6', date: '2026-02-13 16:00', version: 'v1.2.0', status: 'exitoso', description: 'Rediseño de la sección de testimonios' },
      { id: 'd7', date: '2026-02-01 10:00', version: 'v1.1.0', status: 'exitoso', description: 'Formulario de contacto mejorado' },
    ],
    incidents: [],
    teamMembers: ['tm2'],
  },
  {
    id: '3',
    name: 'Clinivet Salud',
    domain: 'clinivet.com.mx',
    status: 'en_marcha',
    plan: 'leon_corporativo',
    lastDeployment: 'Hace 5 horas',
    usage: 'alto',
    clientId: '3',
    environment: 'produccion',
    uptimePercentage: 99.8,
    lastIncident: '2026-02-11',
    techStack: ['Next.js', 'MySQL', 'AWS'],
    createdAt: '2024-03-10',
    metrics: {
      cpu: 78,
      ram: 85,
      storage: 15.3,
      storageTotal: 20,
      bandwidth: 280,
      cpuHistory: generateHistory(78, 20, 24),
      ramHistory: generateHistory(85, 15, 24),
      networkHistory: generateNetworkHistory(280, 120, 24),
    },
    deploymentHistory: [
      { id: 'd8', date: '2026-02-14 07:00', version: 'v3.1.2', status: 'exitoso', description: 'Actualización de calendario de citas' },
      { id: 'd9', date: '2026-02-11 12:00', version: 'v3.1.1', status: 'exitoso', description: 'Corrección en módulo de historial clínico' },
      { id: 'd10', date: '2026-02-09 09:00', version: 'v3.1.0', status: 'exitoso', description: 'Nueva funcionalidad de recordatorios SMS' },
    ],
    incidents: [
      { id: 'i3', date: '2026-02-11', type: 'lentitud', description: 'Base de datos con alto uso durante hora pico', resolved: true, resolvedAt: '2026-02-11' },
      { id: 'i4', date: '2026-01-20', type: 'caida', description: 'Caída temporal por mantenimiento del proveedor de hosting', resolved: true, resolvedAt: '2026-01-20' },
    ],
    teamMembers: ['tm1', 'tm3'],
  },
  {
    id: '4',
    name: 'Restaurante El Dorado',
    domain: 'eldorado.com.co',
    status: 'revisando',
    plan: 'empresa_conectada',
    lastDeployment: 'Hace 3 días',
    usage: 'bajo',
    clientId: '4',
    environment: 'produccion',
    uptimePercentage: 97.5,
    lastIncident: '2026-02-12',
    techStack: ['WordPress', 'WooCommerce', 'DigitalOcean'],
    createdAt: '2024-11-01',
    metrics: {
      cpu: 5,
      ram: 18,
      storage: 3.8,
      storageTotal: 10,
      bandwidth: 15,
      cpuHistory: generateHistory(5, 10, 24),
      ramHistory: generateHistory(18, 10, 24),
      networkHistory: generateNetworkHistory(15, 12, 24),
    },
    deploymentHistory: [
      { id: 'd11', date: '2026-02-11 14:00', version: 'v1.5.0', status: 'fallido', description: 'Actualización de tema con conflicto de plugins' },
      { id: 'd12', date: '2026-02-05 10:00', version: 'v1.4.2', status: 'exitoso', description: 'Menú actualizado con precios nuevos' },
    ],
    incidents: [
      { id: 'i5', date: '2026-02-12', type: 'error', description: 'Conflicto de plugins tras actualización fallida', resolved: false },
    ],
    teamMembers: ['tm3'],
  },
  {
    id: '5',
    name: 'Inmobiliaria Andina',
    domain: 'inmoandina.com',
    status: 'en_marcha',
    plan: 'enterprise',
    lastDeployment: 'Hace 12 horas',
    usage: 'alto',
    clientId: '5',
    environment: 'produccion',
    uptimePercentage: 99.99,
    techStack: ['Next.js', 'MongoDB', 'GCP', 'Mapbox'],
    createdAt: '2023-12-01',
    metrics: {
      cpu: 65,
      ram: 72,
      storage: 45.2,
      storageTotal: 100,
      bandwidth: 450,
      cpuHistory: generateHistory(65, 25, 24),
      ramHistory: generateHistory(72, 18, 24),
      networkHistory: generateNetworkHistory(450, 200, 24),
    },
    deploymentHistory: [
      { id: 'd13', date: '2026-02-14 02:00', version: 'v5.0.3', status: 'exitoso', description: 'Mejoras en el buscador de propiedades' },
      { id: 'd14', date: '2026-02-12 08:00', version: 'v5.0.2', status: 'exitoso', description: 'Integración con portal de crédito' },
      { id: 'd15', date: '2026-02-10 20:00', version: 'v5.0.1', status: 'exitoso', description: 'Corrección de mapa interactivo' },
      { id: 'd16', date: '2026-02-08 14:00', version: 'v5.0.0', status: 'exitoso', description: 'Rediseño completo del portal' },
    ],
    incidents: [],
    teamMembers: ['tm1', 'tm2', 'tm3'],
  },
  {
    id: '6',
    name: 'EduTech Colombia',
    domain: 'edutechco.com',
    status: 'actualizando',
    plan: 'leon_corporativo',
    lastDeployment: 'Hace 30 minutos',
    usage: 'medio',
    clientId: '5',
    environment: 'produccion',
    uptimePercentage: 99.7,
    techStack: ['Vue.js', 'Django', 'PostgreSQL'],
    createdAt: '2024-08-15',
    metrics: {
      cpu: 55,
      ram: 60,
      storage: 8.9,
      storageTotal: 20,
      bandwidth: 200,
      cpuHistory: generateHistory(55, 22, 24),
      ramHistory: generateHistory(60, 18, 24),
      networkHistory: generateNetworkHistory(200, 100, 24),
    },
    deploymentHistory: [
      { id: 'd17', date: '2026-02-14 12:00', version: 'v2.8.0', status: 'en_progreso', description: 'Nuevo módulo de evaluaciones en línea' },
      { id: 'd18', date: '2026-02-10 09:00', version: 'v2.7.5', status: 'exitoso', description: 'Mejoras de accesibilidad' },
    ],
    incidents: [
      { id: 'i6', date: '2026-02-01', type: 'mantenimiento', description: 'Mantenimiento programado de base de datos', resolved: true, resolvedAt: '2026-02-01' },
    ],
    teamMembers: ['tm2', 'tm4'],
  },
  {
    id: '7',
    name: 'Logística Express',
    domain: 'logisticaexpress.mx',
    status: 'detenido',
    plan: 'empresa_conectada',
    lastDeployment: 'Hace 2 semanas',
    usage: 'bajo',
    clientId: '6',
    environment: 'staging',
    uptimePercentage: 0,
    lastIncident: '2026-02-01',
    techStack: ['React', 'Node.js', 'Redis'],
    createdAt: '2025-01-10',
    metrics: {
      cpu: 0,
      ram: 0,
      storage: 2.1,
      storageTotal: 10,
      bandwidth: 0,
      cpuHistory: generateHistory(0, 5, 24),
      ramHistory: generateHistory(0, 5, 24),
      networkHistory: generateNetworkHistory(0, 3, 24),
    },
    deploymentHistory: [
      { id: 'd19', date: '2026-02-01 10:00', version: 'v0.9.0', status: 'exitoso', description: 'Versión beta del sistema de rastreo' },
    ],
    incidents: [
      { id: 'i7', date: '2026-02-01', type: 'caida', description: 'Proyecto detenido por solicitud del cliente', resolved: false },
    ],
    teamMembers: ['tm3'],
  },
  {
    id: '8',
    name: 'Arte Digital MX',
    domain: 'artedigital.mx',
    status: 'en_marcha',
    plan: 'empresa_conectada',
    lastDeployment: 'Hace 6 horas',
    usage: 'medio',
    clientId: '1',
    environment: 'produccion',
    uptimePercentage: 99.9,
    techStack: ['Astro', 'Cloudflare'],
    createdAt: '2025-03-20',
    metrics: {
      cpu: 22,
      ram: 35,
      storage: 4.5,
      storageTotal: 10,
      bandwidth: 90,
      cpuHistory: generateHistory(22, 18, 24),
      ramHistory: generateHistory(35, 14, 24),
      networkHistory: generateNetworkHistory(90, 50, 24),
    },
    deploymentHistory: [
      { id: 'd20', date: '2026-02-14 06:00', version: 'v1.3.0', status: 'exitoso', description: 'Nueva galería de portafolio' },
      { id: 'd21', date: '2026-02-09 11:00', version: 'v1.2.5', status: 'exitoso', description: 'Optimización SEO' },
    ],
    incidents: [],
    teamMembers: ['tm2'],
  },
];

// ——— Mock Clients (6) ———
export const mockClients: Client[] = [
  {
    id: '1',
    name: 'BC Noticias',
    email: 'cliente@empresa.com',
    projects: ['1', '8'],
    plan: 'leon_corporativo',
    company: 'BC Media Group',
    phone: '+57 301 234 5678',
    avatarColor: '#D4AF37',
    registeredAt: '2024-06-15',
    status: 'activo',
    invoices: ['inv1', 'inv2', 'inv3'],
  },
  {
    id: '2',
    name: 'Startup X',
    email: 'contacto@startupx.com',
    projects: ['2'],
    plan: 'empresa_conectada',
    company: 'Startup X SAS',
    phone: '+57 310 987 6543',
    avatarColor: '#3B82F6',
    registeredAt: '2024-09-20',
    status: 'activo',
    invoices: ['inv4', 'inv5'],
  },
  {
    id: '3',
    name: 'Clinivet Salud',
    email: 'admin@clinivet.com.mx',
    projects: ['3'],
    plan: 'leon_corporativo',
    company: 'Clinivet Veterinaria S.A. de C.V.',
    phone: '+52 55 1234 5678',
    avatarColor: '#22C55E',
    registeredAt: '2024-03-10',
    status: 'activo',
    invoices: ['inv6', 'inv7'],
  },
  {
    id: '4',
    name: 'El Dorado Restaurantes',
    email: 'gerencia@eldorado.com.co',
    projects: ['4'],
    plan: 'empresa_conectada',
    company: 'Grupo Gastronómico El Dorado',
    phone: '+57 318 555 1234',
    avatarColor: '#F59E0B',
    registeredAt: '2024-11-01',
    status: 'activo',
    invoices: ['inv8'],
  },
  {
    id: '5',
    name: 'Grupo Andina',
    email: 'tech@grupoandina.com',
    projects: ['5', '6'],
    plan: 'enterprise',
    company: 'Grupo Empresarial Andina S.A.',
    phone: '+57 601 800 9000',
    avatarColor: '#8B5CF6',
    registeredAt: '2023-12-01',
    status: 'activo',
    invoices: ['inv9', 'inv10', 'inv11'],
  },
  {
    id: '6',
    name: 'Logística Express',
    email: 'info@logisticaexpress.mx',
    projects: ['7'],
    plan: 'empresa_conectada',
    company: 'Logística Express de México',
    phone: '+52 33 9876 5432',
    avatarColor: '#EF4444',
    registeredAt: '2025-01-10',
    status: 'inactivo',
    invoices: ['inv12'],
  },
];

// ——— Mock Invoices (12) ———
export const mockInvoices: Invoice[] = [
  { id: 'inv1', clientId: '1', date: '2026-02-01', amount: 2999, concept: 'Plan León Corporativo - Febrero 2026', status: 'pagada' },
  { id: 'inv2', clientId: '1', date: '2026-01-01', amount: 2999, concept: 'Plan León Corporativo - Enero 2026', status: 'pagada' },
  { id: 'inv3', clientId: '1', date: '2025-12-01', amount: 2999, concept: 'Plan León Corporativo - Diciembre 2025', status: 'pagada' },
  { id: 'inv4', clientId: '2', date: '2026-02-01', amount: 999, concept: 'Plan Empresa Conectada - Febrero 2026', status: 'pagada' },
  { id: 'inv5', clientId: '2', date: '2026-01-01', amount: 999, concept: 'Plan Empresa Conectada - Enero 2026', status: 'pagada' },
  { id: 'inv6', clientId: '3', date: '2026-02-01', amount: 2999, concept: 'Plan León Corporativo - Febrero 2026', status: 'pagada' },
  { id: 'inv7', clientId: '3', date: '2026-01-01', amount: 2999, concept: 'Plan León Corporativo - Enero 2026', status: 'pagada' },
  { id: 'inv8', clientId: '4', date: '2026-02-01', amount: 999, concept: 'Plan Empresa Conectada - Febrero 2026', status: 'pendiente' },
  { id: 'inv9', clientId: '5', date: '2026-02-01', amount: 15000, concept: 'Plan Enterprise - Febrero 2026', status: 'pagada' },
  { id: 'inv10', clientId: '5', date: '2026-01-01', amount: 15000, concept: 'Plan Enterprise - Enero 2026', status: 'pagada' },
  { id: 'inv11', clientId: '5', date: '2025-12-01', amount: 15000, concept: 'Plan Enterprise - Diciembre 2025', status: 'pagada' },
  { id: 'inv12', clientId: '6', date: '2026-02-01', amount: 999, concept: 'Plan Empresa Conectada - Febrero 2026', status: 'vencida' },
];

// ——— Mock Support Requests (12) ———
export const mockSupportRequests: SupportRequest[] = [
  {
    id: 'PQRS-001',
    clientId: '1',
    projectId: '1',
    type: 'peticion',
    subject: 'Ampliar RAM a 8GB',
    message: 'Necesitamos más memoria RAM para soportar el aumento de tráfico que hemos tenido en el último mes.',
    status: 'resuelta',
    priority: 'alta',
    category: 'tecnico',
    assignedTo: 'Andrés Rojas',
    createdAt: '2026-02-10',
    resolvedAt: '2026-02-11',
    thread: [
      { id: 't1', author: 'BC Noticias', authorType: 'client', message: 'Necesitamos más RAM, el sitio se pone lento en horas pico.', createdAt: '2026-02-10 09:00' },
      { id: 't2', author: 'Andrés Rojas', authorType: 'admin', message: 'Entendido. Vamos a escalar la memoria a 8GB. El cambio no afectará la disponibilidad.', createdAt: '2026-02-10 11:00' },
      { id: 't3', author: 'Andrés Rojas', authorType: 'admin', message: 'Listo, la memoria fue ampliada exitosamente. Ya deberías notar la mejora.', createdAt: '2026-02-11 08:00' },
    ],
  },
  {
    id: 'PQRS-002',
    clientId: '3',
    projectId: '3',
    type: 'queja',
    subject: 'Caídas frecuentes del servidor',
    message: 'El sitio se ha caído 3 veces esta semana. Necesitamos que esto se resuelva urgentemente.',
    status: 'en_revision',
    priority: 'alta',
    category: 'tecnico',
    assignedTo: 'Andrés Rojas',
    createdAt: '2026-02-12',
    thread: [
      { id: 't4', author: 'Clinivet Salud', authorType: 'client', message: 'El sitio se cae en horas de atención, esto nos afecta directamente.', createdAt: '2026-02-12 10:00' },
      { id: 't5', author: 'Andrés Rojas', authorType: 'admin', message: 'Estamos investigando. Parece ser un tema de picos de uso en la base de datos. Les mantengo al tanto.', createdAt: '2026-02-12 14:00' },
    ],
  },
  {
    id: 'PQRS-003',
    clientId: '4',
    projectId: '4',
    type: 'reclamo',
    subject: 'Facturación incorrecta mes enero',
    message: 'Se nos cobró doble en enero. Necesito una nota de crédito o devolución.',
    status: 'pendiente',
    priority: 'alta',
    category: 'facturacion',
    createdAt: '2026-02-14',
    thread: [
      { id: 't6', author: 'El Dorado Restaurantes', authorType: 'client', message: 'Revisé mi estado de cuenta y hay un cobro duplicado del mes de enero.', createdAt: '2026-02-14 08:00' },
    ],
  },
  {
    id: 'PQRS-004',
    clientId: '1',
    projectId: '1',
    type: 'sugerencia',
    subject: 'Agregar módulo de comentarios',
    message: 'Me gustaría agregar un nuevo módulo de comentarios para que los lectores interactúen con las noticias.',
    status: 'pendiente',
    priority: 'media',
    category: 'funcionalidad',
    createdAt: '2026-02-13',
    thread: [
      { id: 't7', author: 'BC Noticias', authorType: 'client', message: 'Queremos que los lectores puedan comentar las noticias. ¿Es posible?', createdAt: '2026-02-13 15:00' },
    ],
  },
  {
    id: 'PQRS-005',
    clientId: '2',
    projectId: '2',
    type: 'peticion',
    subject: 'Cambiar color del header',
    message: 'Necesito cambiar el color del header a azul oscuro para alinear con nuestra nueva identidad visual.',
    status: 'en_revision',
    priority: 'baja',
    category: 'funcionalidad',
    assignedTo: 'Laura Gutiérrez',
    createdAt: '2026-02-11',
    thread: [
      { id: 't8', author: 'Startup X', authorType: 'client', message: 'Cambiamos nuestra imagen de marca. Necesitamos el header en azul oscuro (#1E3A5F).', createdAt: '2026-02-11 09:00' },
      { id: 't9', author: 'Laura Gutiérrez', authorType: 'admin', message: 'Recibido. Prepararé una vista previa del cambio para que la aprueben antes de publicar.', createdAt: '2026-02-11 16:00' },
    ],
  },
  {
    id: 'PQRS-006',
    clientId: '5',
    projectId: '5',
    type: 'peticion',
    subject: 'Integrar API de WhatsApp Business',
    message: 'Queremos que los clientes puedan contactar agentes inmobiliarios directamente por WhatsApp desde el portal.',
    status: 'en_revision',
    priority: 'media',
    category: 'funcionalidad',
    assignedTo: 'Laura Gutiérrez',
    createdAt: '2026-02-09',
    thread: [
      { id: 't10', author: 'Grupo Andina', authorType: 'client', message: 'Necesitamos un botón de WhatsApp en cada propiedad que conecte con el agente asignado.', createdAt: '2026-02-09 10:00' },
      { id: 't11', author: 'Laura Gutiérrez', authorType: 'admin', message: 'Es factible. Necesitaremos sus credenciales de WhatsApp Business API. ¿Ya tienen cuenta activa?', createdAt: '2026-02-09 15:00' },
      { id: 't12', author: 'Grupo Andina', authorType: 'client', message: 'Sí, ya tenemos la cuenta. Les envío las credenciales por correo seguro.', createdAt: '2026-02-10 09:00' },
    ],
  },
  {
    id: 'PQRS-007',
    clientId: '5',
    projectId: '6',
    type: 'sugerencia',
    subject: 'Modo oscuro para plataforma educativa',
    message: 'Los estudiantes pasan mucho tiempo en la plataforma. Un modo oscuro ayudaría a reducir la fatiga visual.',
    status: 'pendiente',
    priority: 'baja',
    category: 'funcionalidad',
    createdAt: '2026-02-13',
    thread: [
      { id: 't13', author: 'Grupo Andina', authorType: 'client', message: 'Muchos estudiantes nos han pedido modo oscuro. ¿Es algo que se pueda implementar?', createdAt: '2026-02-13 11:00' },
    ],
  },
  {
    id: 'PQRS-008',
    clientId: '3',
    projectId: '3',
    type: 'peticion',
    subject: 'Certificado SSL personalizado',
    message: 'Necesitamos instalar un certificado SSL de nuestra organización en vez del genérico.',
    status: 'resuelta',
    priority: 'media',
    category: 'tecnico',
    assignedTo: 'Andrés Rojas',
    createdAt: '2026-02-05',
    resolvedAt: '2026-02-07',
    thread: [
      { id: 't14', author: 'Clinivet Salud', authorType: 'client', message: 'Por regulación de datos de salud, necesitamos nuestro propio SSL.', createdAt: '2026-02-05 10:00' },
      { id: 't15', author: 'Andrés Rojas', authorType: 'admin', message: 'Entendido. Por favor envíen el certificado (.pem) y la clave privada.', createdAt: '2026-02-05 14:00' },
      { id: 't16', author: 'Andrés Rojas', authorType: 'admin', message: 'Certificado instalado y verificado. Todo en orden.', createdAt: '2026-02-07 09:00' },
    ],
  },
  {
    id: 'PQRS-009',
    clientId: '6',
    projectId: '7',
    type: 'peticion',
    subject: 'Reactivar proyecto en staging',
    message: 'Ya tenemos presupuesto aprobado. Queremos reactivar el proyecto y pasar a producción.',
    status: 'pendiente',
    priority: 'media',
    category: 'tecnico',
    createdAt: '2026-02-14',
    thread: [
      { id: 't17', author: 'Logística Express', authorType: 'client', message: 'Estamos listos para retomar. ¿Qué necesitan de nuestra parte?', createdAt: '2026-02-14 09:00' },
    ],
  },
  {
    id: 'PQRS-010',
    clientId: '1',
    projectId: '8',
    type: 'sugerencia',
    subject: 'Agregar sección de blog',
    message: 'Nos gustaría tener un blog en Arte Digital MX para compartir artículos sobre diseño y tendencias.',
    status: 'cerrada',
    priority: 'baja',
    category: 'funcionalidad',
    assignedTo: 'Laura Gutiérrez',
    createdAt: '2026-01-20',
    resolvedAt: '2026-02-01',
    thread: [
      { id: 't18', author: 'BC Noticias', authorType: 'client', message: 'Queremos un blog sencillo con categorías y búsqueda.', createdAt: '2026-01-20 14:00' },
      { id: 't19', author: 'Laura Gutiérrez', authorType: 'admin', message: 'Implementado y publicado. Pueden gestionar los posts desde el panel de administración.', createdAt: '2026-02-01 10:00' },
      { id: 't20', author: 'BC Noticias', authorType: 'client', message: '¡Perfecto! Muchas gracias, quedó excelente.', createdAt: '2026-02-01 12:00' },
    ],
  },
  {
    id: 'PQRS-011',
    clientId: '4',
    projectId: '4',
    type: 'queja',
    subject: 'Sitio no carga desde el despliegue fallido',
    message: 'Desde la última actualización que falló, el sitio muestra errores a los clientes.',
    status: 'en_revision',
    priority: 'alta',
    category: 'tecnico',
    assignedTo: 'Andrés Rojas',
    createdAt: '2026-02-12',
    thread: [
      { id: 't21', author: 'El Dorado Restaurantes', authorType: 'client', message: 'Los clientes nos dicen que el sitio de pedidos no funciona. Es urgente.', createdAt: '2026-02-12 11:00' },
      { id: 't22', author: 'Andrés Rojas', authorType: 'admin', message: 'Estamos trabajando en revertir la última actualización. En unos minutos debería estar resuelto.', createdAt: '2026-02-12 12:00' },
    ],
  },
  {
    id: 'PQRS-012',
    clientId: '5',
    projectId: '5',
    type: 'peticion',
    subject: 'Reporte mensual de analíticas',
    message: 'Necesitamos un reporte automático mensual con métricas de visitas, leads y conversiones.',
    status: 'resuelta',
    priority: 'media',
    category: 'funcionalidad',
    assignedTo: 'Carlos Méndez',
    createdAt: '2026-01-15',
    resolvedAt: '2026-02-01',
    thread: [
      { id: 't23', author: 'Grupo Andina', authorType: 'client', message: 'Necesitamos reportes automáticos para la junta directiva.', createdAt: '2026-01-15 10:00' },
      { id: 't24', author: 'Carlos Méndez', authorType: 'admin', message: 'Configurado. Recibirán el primer reporte el 1 de febrero.', createdAt: '2026-01-25 16:00' },
      { id: 't25', author: 'Grupo Andina', authorType: 'client', message: 'Recibimos el reporte. Excelente formato y contenido.', createdAt: '2026-02-02 09:00' },
    ],
  },
];

// ——— Mock Activity Log (18) ———
export const mockActivityLog: ActivityLogEntry[] = [
  { id: 'a1', projectId: '1', action: 'Despliegue exitoso v2.4.1 en BC Noticias', type: 'deploy', createdAt: '2026-02-14 10:30' },
  { id: 'a2', projectId: '6', action: 'Despliegue en progreso v2.8.0 en EduTech Colombia', type: 'deploy', createdAt: '2026-02-14 12:00' },
  { id: 'a3', projectId: '8', action: 'Despliegue exitoso v1.3.0 en Arte Digital MX', type: 'deploy', createdAt: '2026-02-14 06:00' },
  { id: 'a4', clientId: '4', action: 'Nueva solicitud PQRS-003: Reclamo de facturación', type: 'support', createdAt: '2026-02-14 08:00' },
  { id: 'a5', clientId: '6', action: 'Nueva solicitud PQRS-009: Reactivar proyecto', type: 'support', createdAt: '2026-02-14 09:00' },
  { id: 'a6', projectId: '5', action: 'Despliegue exitoso v5.0.3 en Inmobiliaria Andina', type: 'deploy', createdAt: '2026-02-14 02:00' },
  { id: 'a7', projectId: '3', action: 'Despliegue exitoso v3.1.2 en Clinivet Salud', type: 'deploy', createdAt: '2026-02-14 07:00' },
  { id: 'a8', projectId: '2', action: 'Despliegue exitoso v1.2.0 en Landing Startup X', type: 'deploy', createdAt: '2026-02-13 16:00' },
  { id: 'a9', clientId: '1', action: 'Nueva solicitud PQRS-004: Sugerencia de mejora', type: 'support', createdAt: '2026-02-13 15:00' },
  { id: 'a10', clientId: '5', action: 'Nueva solicitud PQRS-007: Sugerencia modo oscuro', type: 'support', createdAt: '2026-02-13 11:00' },
  { id: 'a11', projectId: '4', clientId: '4', action: 'Incidente: Conflicto de plugins en Restaurante El Dorado', type: 'incident', createdAt: '2026-02-12 10:00' },
  { id: 'a12', projectId: '3', action: 'Queja recibida sobre caídas frecuentes en Clinivet Salud', type: 'support', createdAt: '2026-02-12 10:00' },
  { id: 'a13', projectId: '5', action: 'Despliegue exitoso v5.0.2 en Inmobiliaria Andina', type: 'deploy', createdAt: '2026-02-12 08:00' },
  { id: 'a14', projectId: '1', action: 'Solicitud PQRS-001 resuelta: RAM ampliada a 8GB', type: 'support', createdAt: '2026-02-11 08:00' },
  { id: 'a15', clientId: '1', action: 'Factura pagada: Plan León Corporativo - Febrero 2026', type: 'billing', createdAt: '2026-02-01 00:00' },
  { id: 'a16', clientId: '5', action: 'Factura pagada: Plan Enterprise - Febrero 2026', type: 'billing', createdAt: '2026-02-01 00:00' },
  { id: 'a17', projectId: '7', action: 'Proyecto Logística Express detenido por solicitud del cliente', type: 'config', createdAt: '2026-02-01 10:00' },
  { id: 'a18', projectId: '3', action: 'Proyecto Clinivet reiniciado tras incidente de lentitud', type: 'restart', createdAt: '2026-01-28 15:00' },
];

// ——— Mock Notifications (6) ———
export const mockNotifications: AppNotification[] = [
  { id: 'n1', title: 'Despliegue exitoso', message: 'BC Noticias v2.4.1 se desplegó correctamente.', type: 'success', read: false, createdAt: '2026-02-14 10:30', link: '/admin/projects' },
  { id: 'n2', title: 'Reclamo de facturación', message: 'El Dorado Restaurantes reportó un cobro duplicado.', type: 'error', read: false, createdAt: '2026-02-14 08:00', link: '/admin/requests' },
  { id: 'n3', title: 'Proyecto en revisión', message: 'Restaurante El Dorado tiene un incidente activo.', type: 'warning', read: false, createdAt: '2026-02-12 10:00', link: '/admin/projects' },
  { id: 'n4', title: 'Actualización en progreso', message: 'EduTech Colombia se está actualizando a v2.8.0.', type: 'info', read: true, createdAt: '2026-02-14 12:00', link: '/admin/projects' },
  { id: 'n5', title: 'Solicitud resuelta', message: 'RAM ampliada exitosamente en BC Noticias.', type: 'success', read: true, createdAt: '2026-02-11 08:00', link: '/admin/requests' },
  { id: 'n6', title: 'Factura vencida', message: 'Logística Express tiene una factura pendiente de pago.', type: 'warning', read: false, createdAt: '2026-02-05 00:00', link: '/admin/clients' },
];

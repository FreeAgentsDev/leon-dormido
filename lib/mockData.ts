// Mock data y propuestas del sistema León Dormido FreeAgents (MXN)

export interface Project {
  id: string;
  name: string;
  domain: string;
  status: 'online' | 'offline';
  plan: 'empresa_conectada' | 'leon_corporativo' | 'enterprise';
  lastDeployment: string;
  usage: 'bajo' | 'medio' | 'alto';
  clientId: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  projects: string[];
  plan: 'empresa_conectada' | 'leon_corporativo' | 'enterprise';
}

export interface SupportRequest {
  id: string;
  clientId: string;
  projectId: string;
  type: 'cambio' | 'mejora' | 'duda';
  message: string;
  status: 'pendiente' | 'en_revision' | 'resuelta';
  createdAt: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  priceMxn?: number;
  features: string[];
  capacity: string;
  type: 'cliente' | 'freeagent';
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

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'BC Noticias',
    domain: 'bcnoticias.com.co',
    status: 'online',
    plan: 'leon_corporativo',
    lastDeployment: 'Hace 2 horas',
    usage: 'medio',
    clientId: '1',
  },
  {
    id: '2',
    name: 'Landing Startup X',
    domain: 'startupx.com',
    status: 'online',
    plan: 'empresa_conectada',
    lastDeployment: 'Hace 1 día',
    usage: 'bajo',
    clientId: '2',
  },
];

// Mock Clients
export const mockClients: Client[] = [
  {
    id: '1',
    name: 'BC Noticias',
    email: 'cliente@empresa.com',
    projects: ['1'],
    plan: 'leon_corporativo',
  },
  {
    id: '2',
    name: 'Startup X',
    email: 'contacto@startupx.com',
    projects: ['2'],
    plan: 'empresa_conectada',
  },
];

// Mock Support Requests
export const mockSupportRequests: SupportRequest[] = [
  {
    id: '1',
    clientId: '1',
    projectId: '1',
    type: 'mejora',
    message: 'Me gustaría agregar un nuevo módulo de comentarios',
    status: 'pendiente',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    clientId: '2',
    projectId: '2',
    type: 'cambio',
    message: 'Necesito cambiar el color del header',
    status: 'en_revision',
    createdAt: '2024-01-14',
  },
];

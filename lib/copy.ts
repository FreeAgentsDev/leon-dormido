/**
 * Copy centralizado — León Dormido · FreeAgents
 * Tono: calmado, cercano, confianza. Sin jerga técnica.
 * Frase central: "Tu proyecto está despierto, incluso cuando tú no lo estás."
 */

// ——— Metadatos y títulos de página ———
export const meta = {
  siteName: 'León Dormido',
  tagline: 'FreeAgents',
  defaultTitle: 'León Dormido · FreeAgents',
  defaultDescription:
    'El panel donde ves el estado de tu proyecto, sin complejidad técnica. Infraestructura traducida a humano.',
  login: {
    title: 'Entrar · León Dormido',
    description: 'Accede al estado de tu proyecto',
  },
  client: {
    home: {
      title: 'Tu proyecto · León Dormido',
      description: 'Estado y salud de tu proyecto',
    },
    project: {
      title: 'Tu proyecto · León Dormido',
      description: 'Detalle y acciones de tu proyecto',
    },
    plan: {
      title: 'Tu plan y crecimiento · León Dormido',
      description: 'Plan actual y opciones de crecimiento',
    },
    support: {
      title: 'Hablar con el equipo · León Dormido',
      description: 'Solicitudes y soporte',
    },
  },
  admin: {
    title: 'Panel FreeAgents · León Dormido',
    description: 'Gestión de proyectos, clientes y solicitudes',
  },
} as const;

// ——— Login ———
export const login = {
  headline: 'Accede al estado de tu proyecto',
  subheadline: 'Sin complejidad técnica. Aquí ves qué está pasando con tu producto.',
  emailLabel: 'Email',
  emailPlaceholder: 'tu@email.com',
  passwordLabel: 'Contraseña',
  passwordPlaceholder: '••••••••',
  submitButton: 'Entrar',
  errorEmpty: 'Por favor completa todos los campos',
  demoUsers: 'Usuarios de prueba',
  demoClient: 'Cliente',
  demoAdmin: 'Admin',
} as const;

// ——— Cliente: Inicio (dashboard) ———
export const clientHome = {
  pageTitle: 'Tu proyecto',
  pageSubtitle: 'Todo en orden. Tu proyecto está en marcha.',
  statusCard: {
    title: 'Estado del proyecto',
    online: 'En marcha',
    offline: 'Revisando',
    descriptionOnline: 'Todo está funcionando correctamente y disponible para tus usuarios.',
    descriptionOffline: 'Estamos revisando tu proyecto. Te avisamos cuando todo esté en orden.',
  },
  domainCard: {
    title: 'Dominio activo',
    description: 'Este es el sitio principal de tu proyecto.',
  },
  lastUpdateCard: {
    title: 'Última actualización',
    description: 'La última actualización de tu proyecto.',
  },
  healthCard: {
    title: 'Salud del proyecto',
    labelLow: 'Tranquilo',
    labelMedium: 'Normal',
    labelHigh: 'Alto',
    descriptionInLimit: 'El uso actual está dentro de lo esperado para tu plan.',
    descriptionNearLimit: 'Tu proyecto está creciendo. Si quieres, podemos revisar opciones para escalar.',
  },
} as const;

// ——— Cliente: Proyecto ———
export const clientProject = {
  pageTitle: 'Tu proyecto',
  statusOnline: 'En marcha',
  statusOffline: 'Revisando',
  actionsTitle: 'Acciones',
  actionsDescription: 'Refrescar el proyecto reinicia el sistema de forma segura. No se pierde información ni configuración.',
  restartButton: 'Refrescar proyecto',
  restartModalTitle: 'Refrescar proyecto',
  restartModalQuestion:
    '¿Quieres refrescar el proyecto? El proceso tarda unos segundos y no afecta tus datos.',
  restartModalConfirm: 'Sí, refrescar',
  restartModalCancel: 'Cancelar',
  restartModalClose: 'Cerrar',
  restarting: 'Refrescando...',
  restartSuccess: 'Listo. Tu proyecto se ha refrescado correctamente.',
} as const;

// ——— Cliente: Plan ———
export const clientPlan = {
  pageTitle: 'Tu plan y crecimiento',
  currentPlanTitle: 'Plan actual',
  usageLabel: 'Cómo va tu proyecto',
  growthTipTitle: 'Tu proyecto está creciendo',
  growthTipDescription:
    'Puede ser buen momento para escalar tu plan y tener más recursos. Si quieres, hablamos y te explicamos las opciones.',
  featuresTitle: 'Qué incluye tu plan',
} as const;

// ——— Cliente: Soporte ———
export const clientSupport = {
  pageTitle: 'Hablar con el equipo',
  cardTitle: 'Pedir un cambio o resolver una duda',
  cardDescription:
    '¿Necesitas un cambio, una mejora o tienes una duda? El equipo FreeAgents revisará tu mensaje y te responderá pronto.',
  typeLabel: 'Tipo de mensaje',
  typeChange: 'Pedir un cambio',
  typeImprove: 'Sugerir una mejora',
  typeQuestion: 'Una duda',
  messageLabel: 'Mensaje',
  messagePlaceholder: 'Cuéntanos qué necesitas...',
  submitButton: 'Enviar mensaje',
  successTitle: 'Mensaje enviado',
  successDescription: 'El equipo FreeAgents revisará tu mensaje y te contactará pronto.',
} as const;

// ——— Navegación cliente ———
export const navClient = {
  home: 'Inicio',
  project: 'Tu proyecto',
  plan: 'Plan y crecimiento',
  support: 'Hablar con el equipo',
  logout: 'Salir',
} as const;

// ——— Navegación admin ———
export const navAdmin = {
  projects: 'Proyectos',
  clients: 'Clientes',
  plans: 'Planes',
  requests: 'Solicitudes',
  logout: 'Salir',
} as const;

// ——— Admin (labels genéricos) ———
export const admin = {
  panelTitle: 'Panel FreeAgents',
  projectsTitle: 'Proyectos',
  clientsTitle: 'Clientes',
  plansTitle: 'Planes',
  requestsTitle: 'Solicitudes',
  plan: 'Plan',
  status: 'Estado',
  actions: 'Acciones',
  view: 'Ver',
  restart: 'Reiniciar',
  restartConfirmTitle: 'Reiniciar proyecto',
  restartConfirmQuestion: '¿Reiniciar este proyecto? El proceso tomará unos segundos.',
  confirm: 'Confirmar',
  cancel: 'Cancelar',
  resolve: 'Marcar como resuelta',
  pending: 'Pendiente',
  inReview: 'En revisión',
  resolved: 'Resuelta',
  change: 'Cambio',
  improve: 'Mejora',
  question: 'Duda',
} as const;

// ——— Estados y mensajes genéricos ———
export const states = {
  loading: 'Cargando...',
  errorGeneric: 'Algo no cargó. Revisa tu conexión o intenta más tarde.',
  empty: 'Aún no hay nada aquí.',
} as const;

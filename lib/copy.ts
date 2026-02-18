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
    monitoring: {
      title: 'Monitoreo · León Dormido',
      description: 'Rendimiento y disponibilidad de tu proyecto',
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
    dashboard: {
      title: 'Panel de control · FreeAgents',
      description: 'Vista general de todos los proyectos y clientes',
    },
    settings: {
      title: 'Configuración · FreeAgents',
      description: 'Ajustes de la plataforma',
    },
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

// ——— Status Labels (expandidos) ———
export const statusLabels = {
  en_marcha: 'En marcha',
  revisando: 'Revisando',
  reiniciando: 'Reiniciando',
  detenido: 'Detenido',
  actualizando: 'Actualizando',
  descriptionEnMarcha: 'Todo funcionando correctamente.',
  descriptionRevisando: 'Estamos revisando tu proyecto.',
  descriptionReiniciando: 'El proyecto se está refrescando.',
  descriptionDetenido: 'Proyecto detenido temporalmente.',
  descriptionActualizando: 'Se está aplicando una actualización.',
} as const;

// ——— Cliente: Inicio (dashboard) ———
export const clientHome = {
  pageTitle: 'Inicio',
  pageSubtitle: 'Todo en orden. Tus proyectos están en marcha.',
  statsProjects: 'Proyectos',
  statsActive: 'Activos',
  statsRequests: 'Solicitudes abiertas',
  statsPlan: 'Tu plan',
  projectsTitle: 'Tus proyectos',
  viewDetail: 'Ver detalle',
  recentActivity: 'Actividad reciente',
  quickActions: 'Acciones rápidas',
  talkToTeam: 'Hablar con el equipo',
  viewPlan: 'Ver tu plan',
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
  tabOverview: 'Vista general',
  tabMetrics: 'Métricas',
  tabDeployments: 'Despliegues',
  tabActions: 'Acciones',
  statusOnline: 'En marcha',
  statusOffline: 'Revisando',
  environment: 'Entorno',
  uptime: 'Disponibilidad',
  techStack: 'Tecnologías',
  team: 'Equipo',
  createdAt: 'Creado',
  cpuUsage: 'Procesador',
  ramUsage: 'Memoria',
  storageUsage: 'Almacenamiento',
  bandwidthUsage: 'Ancho de banda',
  last24h: 'Últimas 24 horas',
  deployDate: 'Fecha',
  deployVersion: 'Versión',
  deployStatus: 'Estado',
  deployDescription: 'Descripción',
  deploySuccess: 'Exitoso',
  deployFailed: 'Fallido',
  deployInProgress: 'En progreso',
  actionsTitle: 'Acciones',
  actionsDescription: 'Refrescar el proyecto reinicia el sistema de forma segura. No se pierde información ni configuración.',
  restartButton: 'Refrescar proyecto',
  stopButton: 'Detener proyecto',
  startButton: 'Iniciar proyecto',
  restartModalTitle: 'Refrescar proyecto',
  restartModalQuestion:
    '¿Quieres refrescar el proyecto? El proceso tarda unos segundos y no afecta tus datos.',
  restartModalConfirm: 'Sí, refrescar',
  restartModalCancel: 'Cancelar',
  restartModalClose: 'Cerrar',
  restarting: 'Refrescando...',
  restartSuccess: 'Listo. Tu proyecto se ha refrescado correctamente.',
  stopModalTitle: 'Detener proyecto',
  stopModalQuestion: '¿Estás seguro de que quieres detener el proyecto? Dejará de estar disponible hasta que lo inicies de nuevo.',
  stopModalConfirm: 'Sí, detener',
  starting: 'Iniciando...',
  startSuccess: 'Tu proyecto está de nuevo en marcha.',
} as const;

// ——— Cliente: Monitoreo ———
export const clientMonitoring = {
  pageTitle: 'Monitoreo',
  pageSubtitle: 'Así va tu proyecto en las últimas 24 horas.',
  selectProject: 'Selecciona un proyecto',
  cpuTitle: 'Uso de procesador',
  ramTitle: 'Uso de memoria',
  networkTitle: 'Tráfico de red',
  uptimeTitle: 'Disponibilidad',
  incidentsTitle: 'Incidentes recientes',
  noIncidents: 'Sin incidentes recientes. Todo en orden.',
  last24h: 'Últimas 24 horas',
  average: 'Promedio',
  incidentDate: 'Fecha',
  incidentType: 'Tipo',
  incidentDescription: 'Descripción',
  incidentStatus: 'Estado',
  incidentResolved: 'Resuelto',
  incidentActive: 'Activo',
  incidentTypeCaida: 'Caída',
  incidentTypeLentitud: 'Lentitud',
  incidentTypeError: 'Error',
  incidentTypeMantenimiento: 'Mantenimiento',
  mbps: 'MB/s',
} as const;

// ——— Cliente: Plan ———
export const clientPlan = {
  pageTitle: 'Tu plan y crecimiento',
  currentPlanTitle: 'Plan actual',
  usageLabel: 'Cómo va tu proyecto',
  usageBreakdown: 'Desglose de uso',
  cpuLabel: 'Procesador',
  ramLabel: 'Memoria',
  storageLabel: 'Almacenamiento',
  growthTipTitle: 'Tu proyecto está creciendo',
  growthTipDescription:
    'Puede ser buen momento para escalar tu plan y tener más recursos. Si quieres, hablamos y te explicamos las opciones.',
  featuresTitle: 'Qué incluye tu plan',
  comparePlans: 'Compara planes',
  currentPlanBadge: 'Tu plan actual',
  billingTitle: 'Historial de facturación',
  invoiceDate: 'Fecha',
  invoiceConcept: 'Concepto',
  invoiceAmount: 'Monto',
  invoiceStatus: 'Estado',
  invoicePaid: 'Pagada',
  invoicePending: 'Pendiente',
  invoiceOverdue: 'Vencida',
} as const;

// ——— Cliente: Soporte (PQRS) ———
export const clientSupport = {
  pageTitle: 'Hablar con el equipo',
  cardTitle: 'Enviar una solicitud',
  cardDescription:
    '¿Necesitas algo? El equipo FreeAgents revisará tu mensaje y te responderá pronto.',
  subjectLabel: 'Asunto',
  subjectPlaceholder: 'Describe brevemente tu solicitud',
  typeLabel: 'Tipo de solicitud',
  typePeticion: 'Petición',
  typeQueja: 'Queja',
  typeReclamo: 'Reclamo',
  typeSugerencia: 'Sugerencia',
  priorityLabel: 'Prioridad',
  priorityAlta: 'Alta',
  priorityMedia: 'Media',
  priorityBaja: 'Baja',
  categoryLabel: 'Categoría',
  categoryTecnico: 'Técnico',
  categoryFacturacion: 'Facturación',
  categoryFuncionalidad: 'Funcionalidad',
  categoryOtro: 'Otro',
  messageLabel: 'Mensaje',
  messagePlaceholder: 'Cuéntanos qué necesitas...',
  submitButton: 'Enviar solicitud',
  successTitle: 'Solicitud enviada',
  successDescription: 'El equipo FreeAgents revisará tu solicitud y te contactará pronto.',
  historyTitle: 'Tus solicitudes anteriores',
  historyEmpty: 'Aún no tienes solicitudes.',
  historyId: 'ID',
  historySubject: 'Asunto',
  historyType: 'Tipo',
  historyPriority: 'Prioridad',
  historyStatus: 'Estado',
  historyDate: 'Fecha',
} as const;

// ——— Cliente: Mi cuenta ———
export const clientAccount = {
  pageTitle: 'Mi cuenta',
  pageSubtitle: 'Administra tu perfil y preferencias.',
  profileTitle: 'Perfil',
  nameLabel: 'Nombre',
  emailLabel: 'Email',
  companyLabel: 'Empresa',
  phoneLabel: 'Teléfono',
  planLabel: 'Plan actual',
  registeredLabel: 'Registrado desde',
  securityTitle: 'Seguridad',
  changePassword: 'Cambiar contraseña',
  currentPassword: 'Contraseña actual',
  newPassword: 'Nueva contraseña',
  confirmPassword: 'Confirmar contraseña',
  saveChanges: 'Guardar cambios',
  saved: 'Cambios guardados',
  preferencesTitle: 'Preferencias',
  emailNotifications: 'Notificaciones por email',
  weeklyReport: 'Resumen semanal',
  alertsLabel: 'Alertas de proyecto',
  dangerZone: 'Zona sensible',
  dangerDescription: 'Estas acciones son irreversibles. Procede con cuidado.',
  deleteAccount: 'Eliminar cuenta',
  logoutButton: 'Cerrar sesión',
} as const;

// ——— Navegación cliente ———
export const navClient = {
  home: 'Inicio',
  project: 'Tu proyecto',
  monitoring: 'Monitoreo',
  plan: 'Plan y crecimiento',
  support: 'Hablar con el equipo',
  account: 'Mi cuenta',
  logout: 'Salir',
} as const;

// ——— Navegación admin ———
export const navAdmin = {
  dashboard: 'Panel',
  projects: 'Proyectos',
  clients: 'Clientes',
  plans: 'Planes',
  requests: 'Solicitudes',
  settings: 'Configuración',
  logout: 'Salir',
} as const;

// ——— Admin: Dashboard ———
export const adminDashboard = {
  pageTitle: 'Panel de control',
  pageSubtitle: 'Vista general de todos los proyectos.',
  totalProjects: 'Proyectos totales',
  activeProjects: 'Proyectos activos',
  totalClients: 'Clientes',
  openRequests: 'Solicitudes abiertas',
  recentActivity: 'Actividad reciente',
  quickActions: 'Acciones rápidas',
  viewAllProjects: 'Ver todos los proyectos',
  viewAllRequests: 'Ver todas las solicitudes',
  alerts: 'Alertas',
  noAlerts: 'Todo en orden. Sin alertas activas.',
  alertProjectDown: 'tiene un incidente activo',
  alertHighPriority: 'solicitud de alta prioridad pendiente',
} as const;

// ——— Admin (labels genéricos) ———
export const admin = {
  panelTitle: 'Panel FreeAgents',
  projectsTitle: 'Proyectos',
  clientsTitle: 'Clientes',
  plansTitle: 'Planes',
  requestsTitle: 'Solicitudes',
  settingsTitle: 'Configuración',
  plan: 'Plan',
  status: 'Estado',
  actions: 'Acciones',
  view: 'Ver',
  restart: 'Reiniciar',
  stop: 'Detener',
  start: 'Iniciar',
  restartConfirmTitle: 'Reiniciar proyecto',
  restartConfirmQuestion: '¿Reiniciar este proyecto? El proceso tomará unos segundos.',
  confirm: 'Confirmar',
  cancel: 'Cancelar',
  resolve: 'Marcar como resuelta',
  close: 'Cerrar solicitud',
  assign: 'Asignar',
  pending: 'Pendiente',
  inReview: 'En revisión',
  resolved: 'Resuelta',
  closed: 'Cerrada',
  peticion: 'Petición',
  queja: 'Queja',
  reclamo: 'Reclamo',
  sugerencia: 'Sugerencia',
  priorityAlta: 'Alta',
  priorityMedia: 'Media',
  priorityBaja: 'Baja',
  searchPlaceholder: 'Buscar...',
  filterByStatus: 'Estado',
  filterByPriority: 'Prioridad',
  filterByType: 'Tipo',
  filterByPlan: 'Plan',
  filterByClient: 'Cliente',
  noResults: 'No se encontraron resultados.',
  client: 'Cliente',
  project: 'Proyecto',
  domain: 'Dominio',
  cpu: 'CPU',
  ram: 'RAM',
  uptimeLabel: 'Uptime',
  subject: 'Asunto',
  message: 'Mensaje',
  date: 'Fecha',
  priority: 'Prioridad',
  category: 'Categoría',
  assignedTo: 'Asignado a',
  thread: 'Conversación',
  type: 'Tipo',
} as const;

// ——— Admin: Configuración ———
export const adminSettings = {
  pageTitle: 'Configuración',
  pageSubtitle: 'Ajustes de la plataforma.',
  generalTitle: 'General',
  platformName: 'Nombre de la plataforma',
  notificationsTitle: 'Notificaciones',
  emailNotifications: 'Notificaciones por email',
  slackNotifications: 'Notificaciones por Slack',
  teamTitle: 'Equipo FreeAgents',
  teamName: 'Nombre',
  teamRole: 'Rol',
  teamEmail: 'Email',
  comingSoon: 'Próximamente',
} as const;

// ——— PQRS labels ———
export const pqrs = {
  peticion: 'Petición',
  queja: 'Queja',
  reclamo: 'Reclamo',
  sugerencia: 'Sugerencia',
  priorityAlta: 'Alta',
  priorityMedia: 'Media',
  priorityBaja: 'Baja',
  categoryTecnico: 'Técnico',
  categoryFacturacion: 'Facturación',
  categoryFuncionalidad: 'Funcionalidad',
  categoryOtro: 'Otro',
} as const;

// ——— Notificaciones ———
export const notifications = {
  title: 'Notificaciones',
  markAllRead: 'Marcar todo como leído',
  empty: 'No tienes notificaciones nuevas.',
} as const;

// ——— Estados y mensajes genéricos ———
export const states = {
  loading: 'Cargando...',
  errorGeneric: 'Algo no cargó. Revisa tu conexión o intenta más tarde.',
  empty: 'Aún no hay nada aquí.',
} as const;

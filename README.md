# León Dormido · FreeAgents

Sistema de gestión de proyectos e infraestructura de FreeAgents. Infraestructura traducida a humano: el panel donde los clientes ven el estado de su proyecto sin complejidad técnica.

## 🎨 Identidad Visual

### Paleta de Colores

**Colores Base:**
- **Fondo Principal** `#2A2A2A` (RGB: 42, 42, 42) - Fondo principal (gris carbón neutro que armoniza con el logo)
- **Deep Navy** `#111827` - Cards / Sidebar
- **Soft White** `#F9FAFB` - Texto principal
- **Muted Gray** `#9CA3AF` - Texto secundario

**Dorados (El León):**
- **Royal Gold** `#D4AF37` - Acentos principales (botones importantes)
- **Soft Gold** `#E6C972` - Hover / Detalles
- **Dark Gold** `#B8962E` - Estados activos

**Estados del Sistema:**
- **Success** `#22C55E` - Online
- **Warning** `#F59E0B` - Uso medio
- **Danger** `#EF4444` - Offline
- **Info** `#3B82F6` - Información

### Tipografía

- **Font Family:** Inter
- **Headings:** Weight 600-700, tracking ligero
- **Body:** Weight 400-500, line-height 1.5-1.6

### Filosofía de Diseño

> "Tu proyecto está dormido, pero vigilado por algo grande."

El diseño transmite elegancia, seguridad y poder silencioso. El dorado no es decorativo, es significativo - se usa solo para acciones importantes y estados "vivos".

## 🚀 Características

- **Panel Cliente**: Vista clara y no técnica para que los clientes entiendan y controlen su proyecto
- **Panel Admin**: Panel de administración para FreeAgents
- **Autenticación simulada**: Sistema de login que redirige según el tipo de usuario
- **Diseño moderno**: Estilo elegante tipo Vercel con identidad propia
- **Responsive**: Layout desktop-first, adaptable a móviles
- **Iconografía**: Lucide Icons con stroke width 1.5

## 📋 Requisitos

- Node.js 18+ 
- npm o yarn

## 🛠 Instalación

```bash
npm install
```

## 🏃 Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 👤 Usuarios de prueba

### Cliente
- **Email**: `cliente@empresa.com`
- **Contraseña**: (cualquier contraseña)
- **Redirige a**: `/dashboard`

### Administrador
- **Email**: `admin@freeagents.co`
- **Contraseña**: (cualquier contraseña)
- **Redirige a**: `/admin/projects`

## 📁 Estructura del proyecto

```
fa-leon-dormido/
├── app/
│   ├── admin/          # Panel de administración
│   │   ├── clients/    # Gestión de clientes
│   │   ├── plans/      # Gestión de planes
│   │   ├── projects/   # Gestión de proyectos
│   │   └── requests/   # Solicitudes de soporte
│   ├── dashboard/      # Panel del cliente
│   │   ├── project/    # Detalles del proyecto
│   │   ├── plan/       # Uso y plan
│   │   └── support/    # Soporte
│   ├── login/          # Página de login
│   └── layout.tsx      # Layout principal
├── components/
│   ├── layouts/        # Componentes de layout (Sidebar, Header)
│   └── ui/             # Componentes reutilizables (Button, Card, Badge, Modal)
├── contexts/
│   └── AuthContext.tsx # Contexto de autenticación
├── lib/
│   ├── mockData.ts     # Datos mock centralizados (planes MXN, comisiones, add-ons)
│   └── copy.ts         # Copy centralizado — tono humano, sin jerga técnica
└── docs/
    └── ANALISIS_LEON_DORMIDO.md  # Análisis profundo y plan de mejoras
```

## 🎨 Stack Tecnológico

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **TailwindCSS 4**
- **Lucide React** (Iconos)

## 🔐 Autenticación

El sistema usa autenticación simulada basada en el email:
- Si el email contiene `@freeagents.co` → Usuario Admin
- Cualquier otro email → Usuario Cliente

El estado de autenticación se guarda en `localStorage` para persistir entre recargas.

## 🎯 Principios de UX

### Copy Style

El sistema habla de forma tranquila, segura y acompañante:

- ❌ "CPU usage at 65%"
- ✅ "Uso del sistema: medio"

- ❌ "Restart service"
- ✅ "Reiniciar aplicación"

- ❌ "Infrastructure limits reached"
- ✅ "Tu proyecto está creciendo"

### Componentes

- **Cards**: Fondo Deep Navy, borde sutil, radius 16px, sombra suave
- **Botones Primarios**: Royal Gold con texto Midnight Navy (acciones importantes)
- **Botones Secundarios**: Transparente con borde, hover dorado
- **Badges**: Con iconos pequeños + texto, nunca solo color

### Animaciones

- Hover: `transition-all 200ms ease-out`
- Loading: Spinner simple
- Success: Check discreto
- Nada de bounce, nada infantil

## 📝 Notas

- No hay backend real, todo funciona con mock data y estados locales
- Los cambios de estado (reiniciar proyecto, marcar solicitud como resuelta) son simulados
- El diseño es desktop-first pero responsive
- El dorado se usa estratégicamente para acciones importantes

## 📐 Análisis y producto

- **`docs/ANALISIS_LEON_DORMIDO.md`**: Análisis profundo del producto, principios de diseño, traducción técnica → humano, plan de mejoras priorizado y checklist de calidad.
- **`lib/copy.ts`**: Todo el copy visible (login, cliente, admin, estados) centralizado para tono consistente y fácil evolución.

## 🚧 Próximos pasos sugeridos

- Agregar más animaciones sutiles
- Implementar notificaciones toast
- Agregar más estados de carga
- Mejorar la experiencia móvil
- Agregar filtros y búsqueda en las tablas del admin
- Implementar modo oscuro/claro (si es necesario)

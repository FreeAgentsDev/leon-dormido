# Análisis profundo — León Dormido · FreeAgents

Documento interno para mejorar y desarrollar León Dormido como producto de largo plazo, alineado con la identidad y los principios del sistema.

---

## 1. Estado actual vs principios

### Lo que ya está bien alineado

| Principio | Estado actual |
|-----------|----------------|
| **Estética premium, sobria** | Paleta dorado/oscuro, Montserrat, bordes dorados. ✓ |
| **No es hosting ni devops** | No se muestran CPU, RAM, SSH, logs. ✓ |
| **Dos tipos de usuario** | Flujos separados Cliente / Admin. ✓ |
| **Estructura base** | Layouts, rutas, componentes UI. ✓ |

### Gaps identificados

| Principio | Gap | Acción |
|-----------|-----|--------|
| **Claridad > potencia visible** | Títulos como "Overview", "Uso del sistema", "Consumo actual" suenan técnicos o genéricos. | Traducir a copy humano: estado, salud, crecimiento. |
| **Copy humano** | Textos dispersos, sin tono narrativo único. Falta "Tu proyecto está despierto". | Centralizar copy y usar narrativa León Dormido. |
| **UX calmada** | Algunos labels (Online/Offline, "Reiniciar aplicación") pueden generar ansiedad. | Suavizar: "Todo bien" / "En marcha", acciones con explicación tranquila. |
| **Estado / Uso / Crecimiento / Salud** | "Uso del sistema" y "Consumo" siguen sonando a métrica técnica. | Renombrar a "Salud del proyecto", "Cómo va tu proyecto". |
| **Identidad emocional** | No hay mensaje explícito de "vigilancia", "confianza", "proyecto vivo". | Añadir copy de bienvenida y resumen que transmita eso. |
| **Escalable y listo para vender** | Copy y metadata genéricos. Sin guía de voz ni documentación de producto. | Documentar voz, crear `lib/copy.ts`, metadata por ruta. |
| **Multi-proyecto a futuro** | UI asume un solo proyecto (mockProjects[0]). | Mantener estructura actual pero preparar nombres/abstracciones para N proyectos. |

---

## 2. Traducción técnica → humano (obligatoria)

El cliente **nunca** debe ver:

- CPU, RAM, logs, SSH, "deploy", "build", "consumo", "uso del sistema" (tal cual).

Todo se traduce a:

| Evitar | Usar (cliente) |
|--------|-----------------|
| Overview | Inicio · Tu proyecto |
| Estado: Online / Offline | En marcha · Revisando (o similar suave) |
| Uso del sistema | Salud del proyecto |
| Consumo actual | Cómo va tu proyecto |
| Último despliegue | Última actualización |
| Reiniciar aplicación | Refrescar el proyecto (y explicar que no se pierde nada) |
| Plan / Uso & Plan | Tu plan · Crecimiento |
| Solicitar cambio | Pedir un cambio · Hablar con el equipo |

Los estados deben sentirse **tranquilos**: "Todo está bien", "En marcha", "Estamos al tanto".

---

## 3. Narrativa y voz

### Frase central

> *"Tu proyecto está despierto, incluso cuando tú no lo estás."*

### Tono

- **Calmado**: sin alarmas innecesarias, sin jerga técnica.
- **Cercano**: "tu proyecto", "tu plan", "nosotros revisamos".
- **Confianza**: "bajo control", "todo en orden", "aquí estamos".
- **Premium pero sobrio**: sin exceso de emojis ni gritos; León Dormido = poder contenido.

### Dónde aplicar

- Login: bienvenida y motivo (ver estado del proyecto, sin complejidad).
- Inicio (dashboard): título + una línea que resuma estado y sensación de control.
- Plan: crecimiento y escalar, no "consumo" ni "límites".
- Proyecto: acciones con nombre claro y una frase que quite miedo ("no se pierde nada").
- Soporte: "Hablar con el equipo", "pedir un cambio", "resolver una duda".
- Admin: puede ser más directo pero sin crudo técnico; "Proyectos", "Clientes", "Planes", "Solicitudes" están bien.

---

## 4. Estructura y escalabilidad del frontend

### Recomendaciones actuales

1. **Copy centralizado**  
   - `lib/copy.ts` (o por dominio: `lib/copy/client.ts`, `lib/copy/admin.ts`) con todos los textos visibles.  
   - Facilita consistencia, traducción futura y cambios de voz sin tocar componentes.

2. **Metadata por ruta**  
   - Títulos y descripciones por página (layout o `metadata` en cada ruta).  
   - Ej.: Inicio: "Tu proyecto · León Dormido"; Login: "Entrar · León Dormido".

3. **Componentes de "estado" reutilizables**  
   - Ej.: `<ProjectStatusCard />`, `<HealthIndicator />` que reciban estado y muestren copy de `copy.ts`.  
   - Un solo lugar para "En marcha" / "Revisando" / mensajes de error.

4. **Preparación multi-proyecto**  
   - Evitar `mockProjects[0]` hardcodeado en muchos sitios.  
   - Un hook o contexto `useCurrentProject()` que devuelva el proyecto activo (aunque hoy sea uno).  
   - Sidebar/header ya pueden pensar en "proyecto actual" como abstracción.

5. **Estados vacíos y error**  
   - Páginas sin datos: mensaje amigable + acción (ej. "Aún no tienes solicitudes" / "Contactar soporte").  
   - Errores: copy que no asuste ("Algo no cargó. Revisa tu conexión o intenta más tarde").

6. **Accesibilidad y UX**  
   - Labels en formularios, `aria` donde aplique, contraste ya cuidado por paleta.  
   - Botones primarios para una sola acción clara por pantalla cuando sea posible.

---

## 5. Plan de mejoras priorizado

### Fase 1 — Copy y narrativa (impacto alto, esfuerzo bajo)

- [ ] Crear `lib/copy.ts` con secciones: cliente, login, estados, planes, soporte, admin.
- [ ] Sustituir "Overview" por "Inicio" y título tipo "Tu proyecto" con subtítulo narrativo.
- [ ] Renombrar "Uso del sistema" → "Salud del proyecto"; "Consumo" → "Cómo va tu proyecto".
- [ ] Añadir en Inicio una línea de cierre tipo "Todo en orden" / "Tu proyecto está en marcha".
- [ ] Login: título y descripción con foco en "ver el estado de tu proyecto sin complejidad".
- [ ] Metadata global y por ruta con títulos y descripciones alineados a León Dormido.

### Fase 2 — UX calmada y estados (impacto alto, esfuerzo medio)

- [ ] Revisar todos los modales y botones de acción: texto que tranquilice (ej. "Refrescar el proyecto" + "No se pierde nada").
- [ ] Estados de éxito/error con copy de `copy.ts` y tono consistente.
- [ ] Empty states en listas (solicitudes, etc.) con mensaje y posible CTA.

### Fase 3 — Componentes y preparación producto (impacto medio, esfuerzo medio)

- [ ] Extraer `<ProjectStatusCard />` y/o `<HealthIndicator />` con copy centralizado.
- [ ] Introducir `useCurrentProject()` (o similar) para no depender de `mockProjects[0]` repartido.
- [ ] Documentar en README o en `docs/` la voz de León Dormido y cómo usar `copy.ts`.

### Fase 4 — Multi-proyecto y producto (impacto alto, esfuerzo alto)

- [ ] Selector de proyecto en header/sidebar cuando haya N proyectos.
- [ ] Rutas o estado que permitan "proyecto activo" sin reescribir toda la UI.
- [ ] Preparar mensajes y flujos para "primer proyecto", "añadir proyecto".

---

## 6. Checklist de calidad por pantalla

Para cada pantalla cliente:

- [ ] ¿Un no técnico entendería el título y la primera línea?
- [ ] ¿Hay algún término técnico que deba sustituirse por copy de la tabla anterior?
- [ ] ¿El estado (éxito, carga, error) tiene mensaje tranquilo y consistente?
- [ ] ¿Las acciones principales tienen un solo CTA claro y, si aplica, una frase que quite miedo?

Para cada pantalla admin:

- [ ] ¿La información está clara sin ser cruda (evitar jerga innecesaria)?
- [ ] ¿Los nombres de secciones (Proyectos, Clientes, Planes, Solicitudes) son consistentes con el resto del producto?

---

## 7. Resumen ejecutivo

León Dormido ya tiene buena base visual y de flujos. Los mayores gaps son:

1. **Copy**: sustituir términos técnicos o genéricos por lenguaje humano (estado, salud, crecimiento, "tu proyecto").
2. **Narrativa**: hacer visible la identidad ("Tu proyecto está despierto") en login e inicio, y en mensajes de estado.
3. **Centralización**: un solo lugar para textos (`lib/copy.ts`) y componentes de estado reutilizables.
4. **Preparación**: abstraer "proyecto actual" y metadata para crecer a multi-proyecto y producto listo para vender.

Priorizar Fase 1 y Fase 2 da el mayor impacto en "listo para clientes reales" y "poder silencioso" sin rediseño completo.

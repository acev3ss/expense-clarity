# GastoClaro

| Field | Value |
|---|---|
| Status | DRAFT |
| Version | 0.1 |
| Date | 2026-12-25 |
| Owner | To be defined |
| Progress | 1 of 12 questions answered |

## 1. Summary

- **Purpose:** Aplicación web para registrar gastos personales y ver en qué se va el dinero cada mes (proposed).
- **Expected outcome:** Una persona puede anotar sus gastos en segundos y consultar un resumen mensual por categorías (proposed).
- **Timeframe:** To be defined
- **Budget:** To be defined

## 2. Background

- **Context:** Los gastos pequeños y frecuentes son difíciles de seguir de memoria o revisando extractos bancarios (proposed).
- **Problem or need:** Falta una forma rápida y privada de saber en qué se gasta el dinero (proposed).
- **Why now:** El inicio de 2027 es un buen momento para empezar a registrar los gastos desde enero (proposed).

## 3. Objectives

| Id | Objective | Measure | Target | Deadline |
|---|---|---|---|---|
| O1 | Registrar un gasto con rapidez (proposed) | Tiempo para añadir un gasto | Menos de 10 segundos | To be defined |
| O2 | Ver el reparto mensual del gasto (proposed) | Resumen por mes y categoría | Totales correctos para cualquier mes con datos | To be defined |
| O3 | Conservar los datos bajo control del usuario (proposed) | Exportación e importación | Copia en CSV recuperable sin pérdidas | To be defined |

## 4. Scope

**In scope**

- Añadir, editar y borrar gastos con importe, fecha, categoría y nota (proposed)
- Categorías predefinidas y propias (proposed)
- Resumen mensual por categoría con un gráfico (proposed)
- Exportar e importar en CSV (proposed)
- Datos guardados en el navegador, en euros y con interfaz en español (proposed)

**Out of scope**

- Cuentas de usuario, servidor y sincronización entre dispositivos (proposed)
- Conexión con bancos (proposed)
- Ingresos, presupuestos y varias monedas (proposed)
- Aplicación móvil nativa (proposed)

## 5. Deliverables

| Id | Deliverable | Owner | Due | Acceptance |
|---|---|---|---|---|
| E1 | Aplicación web funcional (proposed) | To be defined | To be defined | Cumple O1, O2 y O3 |
| E2 | Pruebas automáticas (proposed) | To be defined | To be defined | Todas pasan en CI |
| E3 | Documentación de uso y desarrollo (proposed) | To be defined | To be defined | Permite instalar y usar la aplicación desde cero |

## 6. Stakeholders and roles

| Name | Role | Responsibility | Involvement |
|---|---|---|---|
| To be defined | Responsable del proyecto (proposed) | Decidir el alcance y aprobar el resultado | Alta |
| Claude Code | Desarrollo asistido (proposed) | Escribir código, pruebas y documentación | Alta |
| To be defined | Usuario final (proposed) | Probar la aplicación y dar opinión | Media |

## 7. Timeline

- **Start:** To be defined
- **Deadline:** To be defined

**Phases**

| Phase | Start | End | Output |
|---|---|---|---|
| F1 Base (proposed) | To be defined | To be defined | Proyecto preparado y modelo de datos |
| F2 Funciones (proposed) | To be defined | To be defined | Registro, resumen y CSV |
| F3 Cierre (proposed) | To be defined | To be defined | Pruebas, documentación y publicación |

**Milestones**

| Milestone | Date | Condition |
|---|---|---|
| Primer gasto guardado (proposed) | To be defined | El gasto se conserva al recargar la página |
| Versión v0.1.0 (proposed) | To be defined | Se cumplen los criterios de la sección 13 |

## 8. Work plan (proposed)

| Id | Task | Phase | Owner | Effort | Depends on |
|---|---|---|---|---|---|
| T1 | Crear el proyecto con TypeScript, Vite y Vitest | F1 | Claude Code | Pequeño | - |
| T2 | Definir el modelo de datos y el almacenamiento local | F1 | Claude Code | Pequeño | T1 |
| T3 | Alta, edición y borrado de gastos | F2 | Claude Code | Medio | T2 |
| T4 | Gestión de categorías | F2 | Claude Code | Pequeño | T2 |
| T5 | Resumen mensual con gráfico | F2 | Claude Code | Medio | T3, T4 |
| T6 | Exportar e importar CSV | F2 | Claude Code | Pequeño | T3, T4 |
| T7 | Pruebas y revisión de accesibilidad | F3 | Claude Code | Medio | T5, T6 |
| T8 | Documentación, CI y publicación de v0.1.0 | F3 | Claude Code | Pequeño | T7 |

## 9. Resources and budget

- **Total budget:** To be defined

| Item | Type | Amount | Note |
|---|---|---|---|
| Repositorio en GitHub (proposed) | Servicio | To be defined | Código, issues y CI |
| Alojamiento estático (proposed) | Servicio | To be defined | Por ejemplo, GitHub Pages |

## 10. Constraints, assumptions and dependencies

**Constraints**

- Sin servidor: la aplicación funciona entera en el navegador (proposed)
- Los datos de gastos no se envían a ningún servicio externo (proposed)

**Assumptions**

- El usuario emplea un navegador moderno (proposed)
- Una sola persona usa los datos de cada navegador (proposed)

**Dependencies**

- Node.js, TypeScript, Vite y Vitest (proposed)
- GitHub para el repositorio y la integración continua (proposed)

## 11. Risks

| Id | Risk | Likelihood | Impact | Mitigation | Owner |
|---|---|---|---|---|---|
| R1 | Pérdida de datos al borrar el navegador (proposed) | Media | Alto | Exportación CSV y aviso para hacer copia | Claude (proposed) |
| R2 | El alcance crece antes de la primera versión (proposed) | Media | Medio | Respetar la lista fuera de alcance | To be defined |
| R3 | El registro resulta tedioso y se abandona (proposed) | Media | Alto | Formulario mínimo con fecha y última categoría ya rellenas | Claude (proposed) |

## 12. Communication and governance

- **Progress tracking:** Issues y tablero de GitHub (proposed)
- **Meetings:** Ninguna fija; revisión al cerrar cada fase (proposed)
- **Decisions made by:** El responsable del proyecto (proposed)
- **Change control:** Cada cambio de alcance se anota en un issue y se aprueba antes de programarlo (proposed)

## 13. Quality and acceptance

- **Done when:** Las funciones del alcance funcionan, las pruebas pasan y la documentación está completa (proposed)
- **Approved by:** El responsable del proyecto (proposed)
- **Quality criteria:** Compilación sin errores, importes calculados en céntimos sin errores de redondeo y uso posible con teclado (proposed)

## 14. Open questions and decisions

| Id | Item | Type | Owner | Due |
|---|---|---|---|---|
| D1 | Nombre y objetivo: GastoClaro, registro de gastos personales | Decision | Claude (proposed) | To be defined |
| D2 | Contexto, necesidad y momento del proyecto (sección 2) | Decision | Claude (proposed) | To be defined |
| D3 | Objetivos y alcance (secciones 3 y 4) | Decision | Claude (proposed) | To be defined |
| D4 | Entregables, roles, fases e hitos (secciones 5 a 7) | Decision | Claude (proposed) | To be defined |
| D5 | Tecnología, sin servidor, y recursos (secciones 8 a 10) | Decision | Claude (proposed) | To be defined |
| D6 | Riesgos, seguimiento y criterios de aceptación (secciones 11 a 13) | Decision | Claude (proposed) | To be defined |
| Q1 | ¿Quién es el responsable del proyecto y quiénes son los usuarios? | Question | To be defined | To be defined |
| Q2 | ¿Cuál es la fecha de inicio y la fecha límite? | Question | To be defined | To be defined |
| Q3 | ¿Qué presupuesto hay? | Question | To be defined | To be defined |

## 15. Next steps

| Action | Owner | Due |
|---|---|---|
| Revisar las decisiones de la sección 14 (proposed) | To be defined | To be defined |
| Definir la versión v0.1.0 (proposed) | Claude Code | To be defined |
| Escribir CLAUDE.md (proposed) | Claude Code | To be defined |
| Preparar el repositorio (proposed) | Claude Code | To be defined |

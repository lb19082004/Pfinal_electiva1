# Proyecto Final DevOps — Gestión de Tareas (Electiva 1)

Aplicación web con API REST en Node.js y Express con persistencia en SQLite, contenedorizada con Docker y automatizada mediante un pipeline CI/CD en GitHub Actions.

## Stack Tecnológico
- **Backend:** Node.js 20, Express, SQLite (etter-sqlite3)
- **Frontend:** HTML, CSS y JavaScript estático (public/)
- **Calidad y Pruebas:** ESLint 10, Jest y Supertest
- **Contenedores:** Docker (
ode:20-alpine) con HEALTHCHECK y volumen persistente
- **CI/CD:** GitHub Actions, GitHub Container Registry (ghcr.io) y GitHub Pages

## Endpoints Principales
- GET / — Interfaz web de gestión de tareas
- GET /api/tareas — Lista todas las tareas almacenadas en SQLite
- POST /api/tareas — Crea una nueva tarea
- PATCH /api/tareas/:id — Alterna el estado completado de una tarea
- DELETE /api/tareas/:id — Elimina una tarea
- GET /health — Verificación de salud del servicio
- GET /metrics — Métricas operativas en tiempo real (solicitudes, errores, tareas, uptime)

## Documentación Detallada
- [Guía de Instalación y Ejecución](docs/instalacion.md)
- [Documentación del Pipeline CI/CD](docs/pipeline.md)
- [Manual de Operaciones y Monitoreo](docs/operaciones.md)

---

**Author:** Leury Brand De Jesus
**Matrícula:** 2024-1619

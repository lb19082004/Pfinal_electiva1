# Guía de Instalación y Ejecución

## Requisitos previos
- Node.js 20+
- Git
- Docker Desktop

## Ejecución local
1. Clonar el repositorio:
   \\\ash
   git clone https://github.com/lb19082004/Pfinal_electiva1.git
   cd Pfinal_electiva1
   \\\
2. Instalar dependencias:
   \\\ash
   npm install
   \\\
3. Ejecutar análisis estático y pruebas:
   \\\ash
   npm run lint
   npm test
   \\\
4. Iniciar servidor:
   \\\ash
   npm start
   \\\
   Abrir http://localhost:3000.

## Ejecución con Docker
1. Construir imagen:
   \\\ash
   docker build -t devops-tareas-app .
   \\\
2. Ejecutar contenedor con volumen persistente para SQLite:
   \\\ash
   docker run -d --name app-tareas -p 3000:3000 -v \D:\Electiva1\plantilla-devops-itlalb/data:/app/data devops-tareas-app
   \\\
"@ | Set-Content -Encoding utf8 docs/instalacion.md

@"
# Documentación del Pipeline CI/CD

El flujo automatizado se define en \.github/workflows/ci.yml\ y se ejecuta en cada \push\ o \pull_request\ hacia \main\.

## Etapas
1. **Checkout y entorno Node.js:** descarga el código y configura Node.js 20 con caché de dependencias.
2. **Análisis de código estático (\
pm run lint\):** verifica sintaxis y reglas de calidad con ESLint 10 (\eslint.config.cjs\).
3. **Pruebas automatizadas (\
pm test\):** ejecuta pruebas de integración con Jest y Supertest usando SQLite en memoria (\:memory:\) y reporte de cobertura.
4. **Build y publicación Docker:** construye la imagen basada en \
ode:20-alpine\ y la publica en GitHub Container Registry (\ghcr.io\) en cada \push\ a \main\.
5. **Despliegue de frontend estático:** publica el contenido de \public/\ en GitHub Pages.

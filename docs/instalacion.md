# Guía de Instalación y Ejecución

## Requisitos previos
- Node.js 20+
- Git
- Docker Desktop

## Ejecución local
1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/lb19082004/Pfinal_electiva1.git](https://github.com/lb19082004/Pfinal_electiva1.git)
   cd Pfinal_electiva1
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Ejecutar análisis estático y pruebas:
   ```bash
   npm run lint
   npm test
   ```
4. Iniciar servidor:
   ```bash
   npm start
   ```
   Abrir http://localhost:3000.

## Ejecución con Docker
1. Construir imagen:
   ```bash
   docker build -t devops-tareas-app .
   ```
2. Ejecutar contenedor con volumen persistente para SQLite:
   ```bash
   docker run -d --name app-tareas -p 3000:3000 -v ${PWD}/data:/app/data devops-tareas-app
   ```

# Manual de Operaciones y Monitoreo

## Endpoints de observabilidad
- \GET /health\: comprueba disponibilidad del servicio (\{"estado":"ok"}\).
- \GET /metrics\: expone contadores básicos en memoria (\solicitudes\, \errores\, \	areas\, \segundosActivo\).

## Consulta de logs
- El servidor registra cada petición en formato JSON por salida estándar (\metodo\, \uta\, \estado\, \ms\).
- En Docker:
  \\\ash
  docker logs -f app-tareas
  \\\

## Respuesta ante fallos
- **Fallo en CI/CD:** revisar el detalle del paso fallido en la pestaña *Actions* de GitHub y corregir lint, pruebas o construcción antes de desplegar.
- **Caída del servicio:** inspeccionar \docker ps\ y \docker logs app-tareas\, reiniciar el contenedor (\docker restart app-tareas\) o desplegar la imagen anterior desde \ghcr.io\.

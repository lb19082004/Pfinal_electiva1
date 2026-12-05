// Aplicación web con persistencia en SQLite + endpoints de salud y métricas.
const express = require('express');
const path = require('path');

function normalizarTarea(fila) {
  return {
    id: fila.id,
    titulo: fila.titulo,
    completada: Boolean(fila.completada)
  };
}

function createApp(db) {
  if (!db) {
    throw new Error('Se requiere una instancia de base de datos SQLite');
  }

  const app = express();
  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  const metricas = { solicitudes: 0, errores: 0, inicio: Date.now() };

  // Registro (log) simple de cada solicitud: base para el monitoreo.
  app.use((req, res, next) => {
    metricas.solicitudes++;
    const t0 = Date.now();
    res.on('finish', () => {
      if (res.statusCode >= 500) metricas.errores++;
      if (process.env.NODE_ENV !== 'test') {
        console.log(JSON.stringify({
          nivel: 'info',
          metodo: req.method,
          ruta: req.path,
          estado: res.statusCode,
          ms: Date.now() - t0
        }));
      }
    });
    next();
  });

  app.get('/health', (req, res) => res.json({ estado: 'ok' }));

  app.get('/metrics', (req, res) => {
    db.get('SELECT COUNT(*) AS total FROM tareas', [], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Error al consultar métricas' });
      }
      res.json({
        solicitudes: metricas.solicitudes,
        errores: metricas.errores,
        tareas: row ? row.total : 0,
        segundosActivo: Math.round((Date.now() - metricas.inicio) / 1000)
      });
    });
  });

  app.get('/api/tareas', (req, res) => {
    db.all('SELECT id, titulo, completada FROM tareas ORDER BY id ASC', [], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener las tareas' });
      }
      res.json(rows.map(normalizarTarea));
    });
  });

  app.post('/api/tareas', (req, res) => {
    const titulo = (req.body && typeof req.body.titulo === 'string') ? req.body.titulo.trim() : '';
    if (!titulo) {
      return res.status(400).json({ error: 'El título es obligatorio' });
    }

    db.run('INSERT INTO tareas (titulo, completada) VALUES (?, 0)', [titulo], function onInsert(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al crear la tarea' });
      }
      res.status(201).json({
        id: this.lastID,
        titulo,
        completada: false
      });
    });
  });

  app.patch('/api/tareas/:id', (req, res) => {
    const id = Number(req.params.id);
    db.get('SELECT id, titulo, completada FROM tareas WHERE id = ?', [id], (err, tarea) => {
      if (err) {
        return res.status(500).json({ error: 'Error al buscar la tarea' });
      }
      if (!tarea) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
      }

      const nuevoEstado = tarea.completada ? 0 : 1;
      db.run('UPDATE tareas SET completada = ? WHERE id = ?', [nuevoEstado, id], function onUpdate(updateErr) {
        if (updateErr) {
          return res.status(500).json({ error: 'Error al actualizar la tarea' });
        }
        res.json({
          id: tarea.id,
          titulo: tarea.titulo,
          completada: Boolean(nuevoEstado)
        });
      });
    });
  });

  return app;
}

module.exports = { createApp };
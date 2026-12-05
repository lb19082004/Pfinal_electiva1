const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

function abrirBaseDatos(dbPath = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'tareas.db')) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) return reject(err);
      db.run(
        `CREATE TABLE IF NOT EXISTS tareas (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          titulo TEXT NOT NULL,
          completada INTEGER NOT NULL DEFAULT 0
        )`,
        (createErr) => {
          if (createErr) return reject(createErr);
          resolve(db);
        }
      );
    });
  });
}

module.exports = { abrirBaseDatos };
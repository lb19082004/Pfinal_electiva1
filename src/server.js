const { abrirBaseDatos } = require('./db');
const { createApp } = require('./app');

const PORT = process.env.PORT || 3000;

abrirBaseDatos()
  .then((db) => {
    const app = createApp(db);
    app.listen(PORT, () => {
      console.log(JSON.stringify({
        nivel: 'info',
        mensaje: 'servidor_iniciado',
        puerto: PORT
      }));
    });
  })
  .catch((err) => {
    console.error(JSON.stringify({
      nivel: 'error',
      mensaje: 'error_arranque_bd',
      error: err.message
    }));
    process.exit(1);
  });
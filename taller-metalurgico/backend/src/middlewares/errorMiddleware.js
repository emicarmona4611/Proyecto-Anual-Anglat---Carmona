// Middleware propio: registra método, ruta y hora de cada pedido
export const registrarPeticion = (req, res, next) => {
  const hora = new Date().toLocaleTimeString();
  console.log(`[${hora}] ${req.method} ${req.originalUrl}`);
  next();
};

// Middleware para rutas no encontradas (404 en formato JSON)
export const rutaNoEncontrada = (req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
};

// Middleware centralizado de errores (500 en formato JSON)
export const manejarErrores = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
};
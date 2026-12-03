# Taller Metalúrgico - Sistema de Gestión y Stock

Aplicación web Full Stack desarrollada para la gestión de inventario de materiales y cotizaciones de un taller metalúrgico, realizada como proyecto final para la materia **Programación 4**.

## Tecnologías utilizadas

* **Frontend:** React, Vite, JavaScript (ES6+), HTML5, CSS3.
* **Backend:** Node.js, Express, CORS.
* **Persistencia de datos:** Archivo JSON local (`backend/src/data/materiales.json`).

---

## Estructura del proyecto

```text
taller-metalurgico/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── materialesController.js
│   │   ├── data/
│   │   │   └── materiales.json
│   │   ├── middlewares/
│   │   │   └── errorMiddleware.js
│   │   ├── routes/
│   │   │   └── materialesRoutes.js
│   │   └── index.js
│   └── package.json
├── src/
│   ├── components/
│   ├── pages/
│   │   └── Stock.jsx
│   └── ...
├── .env
├── package.json
└── README.md
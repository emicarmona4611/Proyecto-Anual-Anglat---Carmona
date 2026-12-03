# 🛠️ Taller Metalúrgico — Sistema de Gestión y Presupuestos

Aplicación web desarrollada para la gestión integral de un taller metalúrgico. Permite administrar el inventario de materiales en tiempo real, calcular presupuestos detallados, gestionar el ciclo de vida de cada proyecto y controlar el acceso mediante inicio de sesión.

---

## 🚀 Funcionalidades Principales

* **Autenticación (Login / Logout):** Pantalla de inicio de sesión con persistencia de sesión en `localStorage` y botón de cierre de sesión desde el menú lateral.
* **Inicio (Dashboard):** Panel de control con indicadores dinámicos (proyectos activos, clientes activos) y vista rápida de proyectos recientes y precios de materiales.
* **Stock de Materiales:** Catálogo con CRUD completo (crear, listar, buscar, editar y eliminar insumos) conectado a una API REST en Node.js, con alertas visuales de stock mínimo.
* **Calculadora de Presupuestos:** Módulo integrado para armar cotizaciones seleccionando materiales del catálogo real, calculando subtotales, mano de obra y total final, con opción de guardar el presupuesto directamente como proyecto.
* **Proyectos:** Seguimiento de obras organizadas por estado (**Presupuestos**, **En Curso** y **Finalizados**), con aprobación de presupuestos, barra deslizante de avance (pasa a finalizado automáticamente al llegar al 100%) y eliminación.
* **Calendario y Contacto:** Vista de agenda del taller y configuración de perfil del propietario y nombre del taller.

---

## 🔑 Acceso Demo

Para ingresar al sistema desde la pantalla de Login:
* **Usuario:** `admin`
* **Contraseña:** `1234`

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React, Vite, HTML5, CSS3, JavaScript (ES6+)
* **Backend:** Node.js (API REST para gestión de materiales)
* **Persistencia:** API Backend (`materiales`) + `localStorage` (`proyectos` y `sesión`)
* **Control de Versiones:** Git & GitHub

---

## 📁 Estructura del Proyecto

```text
taller-metalurgico
├── public/
├── src/
│   ├── components/
│   │   ├── KpiCard.jsx
│   │   ├── Modal.jsx
│   │   ├── QuoteCalculator.jsx
│   │   ├── Sidebar.jsx
│   │   └── Topbar.jsx
│   ├── pages/
│   │   ├── Calendar.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Projects.jsx
│   │   └── Stock.jsx
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── package.json
└── README.md


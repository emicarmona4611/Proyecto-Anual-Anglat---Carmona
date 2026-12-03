import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, '../data/materiales.json');

async function leerMateriales() {
  const data = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(data);
}

async function guardarMateriales(materiales) {
  await fs.writeFile(DATA_PATH, JSON.stringify(materiales, null, 2));
}

export const obtenerTodos = async (req, res, next) => {
  try {
    const materiales = await leerMateriales();
    res.status(200).json(materiales);
  } catch (error) {
    next(error);
  }
};

export const obtenerPorId = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const materiales = await leerMateriales();
    const material = materiales.find((m) => m.id === id);

    if (!material) {
      return res.status(404).json({ error: 'Material no encontrado' });
    }
    res.status(200).json(material);
  } catch (error) {
    next(error);
  }
};

export const crearMaterial = async (req, res, next) => {
  try {
    const { nombre, categoria, precio, stock } = req.body;

    if (!nombre || !categoria || typeof precio !== 'number' || typeof stock !== 'number') {
      return res.status(400).json({ error: 'Faltan datos obligatorios o el formato es inválido' });
    }

    const materiales = await leerMateriales();
    const nuevoId = materiales.length > 0 ? Math.max(...materiales.map((m) => m.id)) + 1 : 1;

    const nuevoMaterial = { id: nuevoId, nombre, categoria, precio, stock };
    materiales.push(nuevoMaterial);
    await guardarMateriales(materiales);

    res.status(201).json(nuevoMaterial);
  } catch (error) {
    next(error);
  }
};

export const actualizarMaterial = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { nombre, categoria, precio, stock } = req.body;

    if (!nombre || !categoria || typeof precio !== 'number' || typeof stock !== 'number') {
      return res.status(400).json({ error: 'Faltan datos obligatorios o el formato es inválido' });
    }

    const materiales = await leerMateriales();
    const indice = materiales.findIndex((m) => m.id === id);

    if (indice === -1) {
      return res.status(404).json({ error: 'Material no encontrado' });
    }

    materiales[indice] = { id, nombre, categoria, precio, stock };
    await guardarMateriales(materiales);

    res.status(200).json(materiales[indice]);
  } catch (error) {
    next(error);
  }
};

export const eliminarMaterial = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const materiales = await leerMateriales();
    const indice = materiales.findIndex((m) => m.id === id);

    if (indice === -1) {
      return res.status(404).json({ error: 'Material no encontrado' });
    }

    materiales.splice(indice, 1);
    await guardarMateriales(materiales);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
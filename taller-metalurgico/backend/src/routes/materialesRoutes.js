import { Router } from 'express';
import {
  obtenerTodos,
  obtenerPorId,
  crearMaterial,
  actualizarMaterial,
  eliminarMaterial,
} from '../controllers/materialesController.js';

const router = Router();

router.get('/', obtenerTodos);
router.get('/:id', obtenerPorId);
router.post('/', crearMaterial);
router.put('/:id', actualizarMaterial);
router.delete('/:id', eliminarMaterial);

export default router;
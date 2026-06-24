import { Router } from 'express';
import { TodoController } from '../controllers/todoController.js';

const router = Router();

// CRUD Routes
router.post('/todos', TodoController.create);
router.get('/todos', TodoController.getAll);
router.get('/todos/:id', TodoController.getById);
router.put('/todos/:id', TodoController.update);
router.patch('/todos/:id/status', TodoController.updateStatus);
router.delete('/todos/:id', TodoController.delete);

export default router;

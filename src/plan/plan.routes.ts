import express from 'express';
import { planController } from './plan.controller';

const router = express.Router();

router.get('/', planController.getAll);
router.get('/:id', planController.getById);
router.post('/', planController.create);
router.patch('/:id', planController.update);

export default router;

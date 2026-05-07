import express from 'express';
import { videoController } from './video.controller';

const router = express.Router();

router.get('/', videoController.getAll);
router.get('/course/:courseId', videoController.getByCourse);
router.get('/:id', videoController.getById);
router.post('/', videoController.create);
router.patch('/:id', videoController.update);

export default router;

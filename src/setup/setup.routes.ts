import { Router } from 'express';
import * as setupController from './setup.controller';

const router = Router();

router.get('/', setupController.getTestSetup);
router.post('/seed', setupController.seed);

export default router;

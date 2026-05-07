import { Router } from 'express';
import * as mailController from './mail.controller';

const router = Router();

router.get('/', mailController.getTestMail);

export default router;

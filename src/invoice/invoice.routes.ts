import { Router } from 'express';
import * as invoiceController from './invoice.controller';

const router = Router();

router.get('/', invoiceController.getTestInvoice);

export default router;

import { Router } from 'express';
import * as supplierController from './supplier.controller';

const router = Router();

router.get('/', supplierController.getTestSupplier);

export default router;

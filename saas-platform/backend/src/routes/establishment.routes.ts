import { Router } from 'express';
import { getEstablishments, getEstablishmentById } from '../controllers/establishment.controller';

const router = Router();

router.get('/', getEstablishments);
router.get('/:id', getEstablishmentById);

export default router;
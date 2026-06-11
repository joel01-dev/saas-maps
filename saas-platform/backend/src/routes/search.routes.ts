import { Router } from 'express';
import { searchEstablishments, runAutomatedSearch } from '../controllers/search.controller';

const router = Router();

router.post('/search', searchEstablishments);
router.post('/run', runAutomatedSearch);

export default router;
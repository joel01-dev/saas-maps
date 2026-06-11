import { Router } from 'express';
import authRoutes from './auth.routes';
import searchRoutes from './search.routes';
import establishmentRoutes from './establishment.routes';
import leadRoutes from './lead.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/search', searchRoutes);
router.use('/establishments', establishmentRoutes);
router.use('/leads', leadRoutes);

export default router;
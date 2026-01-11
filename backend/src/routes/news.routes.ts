import { Router } from 'express';
import { authMiddleware } from '../middlewares/authMiddleware';
import * as newsController from '../controllers/newsController';

const router = Router();

// Routes admin (protégées) - DOIVENT être avant les routes dynamiques
router.get('/admin/all', authMiddleware, newsController.getAllNewsAdmin);
router.post('/', authMiddleware, newsController.createNews);
router.put('/:id', authMiddleware, newsController.updateNews);
router.delete('/:id', authMiddleware, newsController.deleteNews);

// Routes publiques
router.get('/', newsController.getPublicNews);
router.get('/:slug', newsController.getNewsBySlug);

export default router;
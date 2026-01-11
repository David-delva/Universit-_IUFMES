import { Router } from 'express';
import { createContactMessage, getAllMessages, updateMessageStatus } from '../controllers/contactController';
import { authMiddleware, adminOnly } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', createContactMessage);
router.get('/', authMiddleware, adminOnly, getAllMessages);
router.patch('/:id', authMiddleware, adminOnly, updateMessageStatus);

export default router;

import { Router } from 'express';
import { getConversations, getMessages } from '../controllers/chat.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/conversations', getConversations);
router.get('/:partnerId', getMessages);

export default router;

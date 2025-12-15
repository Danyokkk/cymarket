import { Router } from 'express';
import { getPendingListings, approveListing, rejectListing } from '../controllers/admin.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// Only ADMIN or MODERATOR can access these routes
router.use(authenticate, authorize(['ADMIN', 'MODERATOR']));

router.get('/pending-listings', getPendingListings);
router.post('/listings/:id/approve', approveListing);
router.post('/listings/:id/reject', rejectListing);

export default router;

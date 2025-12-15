import { Router } from 'express';
import { createListing, getListings, getListingById, analyzeListingImage, getActiveCategories } from '../controllers/listing.controller';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = Router();

router.post('/analyze', authenticate, upload.single('image'), analyzeListingImage);
router.post('/', authenticate, upload.array('files', 10), createListing);
router.get('/', getListings);
router.get('/categories', getActiveCategories); // Must be before /:id to avoid collision
router.get('/:id', getListingById);

export default router;

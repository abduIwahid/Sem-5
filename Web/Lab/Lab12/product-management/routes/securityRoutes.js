import express from 'express';
import { unsafeSearch, safeSearch } from '../controllers/securityController.js';

const router = express.Router();
router.get('/unsafe-search', unsafeSearch);
router.get('/safe-search', safeSearch);
export default router;

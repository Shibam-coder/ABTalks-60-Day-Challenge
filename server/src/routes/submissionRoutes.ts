import { Router } from 'express';
import { submitProof } from '../controllers/submissionController.js';

const router = Router();

router.post('/challenges/:dayNumber/submit', submitProof);

export default router;

import { Router } from 'express';
import { getStudent, getDashboardState } from '../controllers/studentController.js';

const router = Router();

router.get('/student', getStudent);
router.get('/dashboard', getDashboardState);

export default router;

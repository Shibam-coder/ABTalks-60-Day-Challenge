import { Router } from 'express';
import { getChallenges, getChallenge } from '../controllers/challengeController.js';

const router = Router();

router.get('/challenges', getChallenges);
router.get('/challenges/:dayNumber', getChallenge);

export default router;

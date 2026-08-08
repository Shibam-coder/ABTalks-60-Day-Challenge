import type { Request, Response, NextFunction } from 'express';
import { getAllChallenges, getChallengeByDay } from '../services/challengeService.js';

export async function getChallenges(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const challenges = await getAllChallenges();
    res.json(challenges);
  } catch (err) {
    next(err);
  }
}

export async function getChallenge(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const dayParam = Array.isArray(req.params.dayNumber) ? req.params.dayNumber[0] : req.params.dayNumber;
    const dayNumber = parseInt(dayParam, 10);
    if (isNaN(dayNumber)) {
      res.status(400).json({ error: 'Invalid day number parameter' });
      return;
    }

    const challenge = await getChallengeByDay(dayNumber);
    res.json(challenge);
  } catch (err) {
    next(err);
  }
}

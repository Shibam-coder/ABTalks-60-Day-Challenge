import type { Request, Response, NextFunction } from 'express';
import { submitDayProof } from '../services/submissionService.js';
import { proofSubmissionSchema } from '../utils/validators.js';

export async function submitProof(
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

    const validationResult = proofSubmissionSchema.safeParse(req.body);
    if (!validationResult.success) {
      res.status(400).json({
        error: 'Validation failed',
        details: validationResult.error.flatten().fieldErrors,
      });
      return;
    }

    const updatedAppState = await submitDayProof(dayNumber, validationResult.data);
    res.json(updatedAppState);
  } catch (err) {
    next(err);
  }
}

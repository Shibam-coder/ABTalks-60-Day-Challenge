import type { Request, Response, NextFunction } from 'express';
import { runCanonicalReset } from '../services/seedService.js';
import { getFullAppState } from '../services/studentService.js';

export async function resetDatabase(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await runCanonicalReset();
    const freshAppState = await getFullAppState();
    res.json({
      message: 'Database successfully reset to initial seed state',
      appState: freshAppState,
    });
  } catch (err) {
    next(err);
  }
}

import type { Request, Response, NextFunction } from 'express';
import { getStudentProfile, getFullAppState } from '../services/studentService.js';

export async function getStudent(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const student = await getStudentProfile();
    res.json(student);
  } catch (err) {
    next(err);
  }
}

export async function getDashboardState(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const appState = await getFullAppState();
    res.json(appState);
  } catch (err) {
    next(err);
  }
}

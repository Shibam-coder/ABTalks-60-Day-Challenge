import type { StudentState, ProofOfWork } from '../types';

export const mockStudent: StudentState = {
  name: 'Aryan',
  currentDay: 12,
  totalDays: 60,
  currentStreak: 11,
  maxStreak: 11,
  projects: 11,
  githubCommits: 19,
  linkedinPosts: 10,
  missedYesterday: true,
  completedDays: [1, 7],
  inProgressDays: [12],
  lockedDays: [13, 14, 18],
};

export const mockProofOfWork: ProofOfWork = {
  completedProjects: 11,
  githubCommits: 19,
  linkedInPosts: 10,
};

import type { Student, ProofOfWork } from '../types';

export const mockStudent: Student = {
  name: 'Aryan',
  currentDay: 12,
  yesterdayStatus: 'Missed',
  currentStreak: 11,
  totalDays: 60,
};

export const mockProofOfWork: ProofOfWork = {
  completedProjects: 11,
  githubCommits: 19,
  linkedInPosts: 10,
};

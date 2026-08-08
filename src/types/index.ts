export interface Student {
  name: string;
  currentDay: number;
  yesterdayStatus: 'Completed' | 'Missed';
  currentStreak: number;
  totalDays: number;
}

export interface ProofOfWork {
  completedProjects: number;
  githubCommits: number;
  linkedInPosts: number;
}

export interface Milestone {
  id: string;
  title: string;
  targetDays: number;
  currentDays: number;
  rewardText: string;
}

export interface ChallengeTaskItem {
  id: string;
  text: string;
  isCompleted?: boolean;
}

export interface ChallengeDay {
  dayNumber: number;
  title: string;
  description: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  isComebackTask?: boolean;
  estimatedDurationMinutes?: number;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks?: ChallengeTaskItem[];
}

export interface Submission {
  dayNumber: number;
  githubUrl: string;
  linkedInUrl: string;
  autoBragDraft: string;
  submittedAt?: string;
}

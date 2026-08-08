export interface TaskItem {
  id: string;
  text: string;
  isCompleted?: boolean;
}

export interface StudentState {
  name: string;
  currentDay: number;
  totalDays: number;
  currentStreak: number;
  maxStreak: number;
  projects: number;
  githubCommits: number;
  linkedinPosts: number;
  missedYesterday: boolean;
  completedDays: number[];
  inProgressDays: number[];
  lockedDays: number[];
}

export interface ChallengeState {
  dayNumber: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
  type: 'regular' | 'comeback';
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  checklist: TaskItem[];
}

export interface MilestoneState {
  name: string;
  progress: number;
  target: number;
  nextReward: string;
}

export interface ProofState {
  githubSubmitted: boolean;
  linkedinSubmitted: boolean;
  proofSubmitted: boolean;
  githubUrl: string;
  linkedinUrl: string;
  linkedinDraft: string;
  draftVariationIndex: number;
}

export interface AppState {
  student: StudentState;
  challenge: ChallengeState;
  milestone: MilestoneState;
  proof: ProofState;
  allChallenges: ChallengeState[];
}

export type AppAction =
  | { type: 'SET_STUDENT'; payload: Partial<StudentState> }
  | { type: 'COMPLETE_DAY'; payload: { dayNumber: number } }
  | { type: 'SET_GITHUB_PROOF'; payload: { url: string } }
  | { type: 'SET_LINKEDIN_PROOF'; payload: { url: string } }
  | { type: 'SUBMIT_PROOF' }
  | { type: 'UPDATE_LINKEDIN_DRAFT'; payload: { draft: string } }
  | { type: 'REGENERATE_LINKEDIN_DRAFT' }
  | { type: 'MISS_DAY'; payload: { dayNumber: number } }
  | { type: 'START_COMEBACK' }
  | { type: 'RESET_APP' };

// Legacy compatibility types for existing imports
export type Student = StudentState;
export type ProofOfWork = {
  completedProjects: number;
  githubCommits: number;
  linkedInPosts: number;
};
export type Milestone = MilestoneState;
export type ChallengeTaskItem = TaskItem;
export type ChallengeDay = {
  dayNumber: number;
  title: string;
  description: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  isComebackTask?: boolean;
  estimatedDurationMinutes?: number;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  tasks?: ChallengeTaskItem[];
};
export type Submission = {
  dayNumber: number;
  githubUrl: string;
  linkedInUrl: string;
  autoBragDraft: string;
  submittedAt?: string;
};

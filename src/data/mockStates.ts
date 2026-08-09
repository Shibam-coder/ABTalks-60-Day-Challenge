import type { AppState } from '../types';

export type MockMode = 'NORMAL' | 'FIRST_DAY' | 'MISSED_DAY' | 'EMPTY_PROFILE';

/**
 * MOCK_MODE Configuration (Development State Switch)
 * Change this constant to test different edge cases:
 * - "NORMAL": Canonical Aryan Day 12 Comeback state
 * - "FIRST_DAY": Brand-new student (Builder), Day 1, 0 streak, no completed days
 * - "MISSED_DAY": Missed yesterday comeback state
 * - "EMPTY_PROFILE": New student with 0 projects/commits/posts
 */
export const MOCK_MODE: MockMode = 'FIRST_DAY';

export const NORMAL_STATE: AppState = {
  student: {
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
  },
  challenge: {
    dayNumber: 12,
    title: 'Build a REST API',
    description: 'Create a REST API with CRUD operations for a student task tracker.',
    status: 'in-progress',
    type: 'comeback',
    estimatedTime: '45 min',
    difficulty: 'Intermediate',
    checklist: [
      { id: '1', text: 'Initialize Project & Framework: Set up Node.js/Express, Python/FastAPI, or the preferred stack.' },
      { id: '2', text: 'Implement CRUD Routes: Create POST, GET, PUT/PATCH, and DELETE routes.' },
      { id: '3', text: 'Mock Database / In-Memory Storage: Use a simple array or mock database.' },
      { id: '4', text: 'Handle API Errors: Include clear 404 and 400 error responses.' },
      { id: '5', text: 'Document Endpoints: Add README or Swagger documentation.' },
      { id: '6', text: 'Push to GitHub: Commit changes and push the repository.' },
    ],
  },
  milestone: {
    name: '14 Day Builder',
    progress: 11,
    target: 14,
    nextReward: 'Next reward unlocks in 3 days',
  },
  proof: {
    githubSubmitted: false,
    linkedinSubmitted: false,
    proofSubmitted: false,
    githubUrl: '',
    linkedinUrl: '',
    linkedinDraft: `Day 12/60 of the ABTalks Challenge 🚀\n\nToday I built a REST API for a student task tracker with CRUD operations, structured JSON responses, and error handling.\n\nAnother day of turning what I learn into something I can actually show.\n\n#BuildInPublic #CodingChallenge #WebDevelopment`,
    draftVariationIndex: 0,
  },
  allChallenges: [
    {
      dayNumber: 1,
      title: 'Git Foundations',
      description: 'Master essential Git commands, commit hygiene, and GitHub repository setup.',
      status: 'completed',
      type: 'regular',
      estimatedTime: '30 min',
      difficulty: 'Beginner',
      checklist: [{ id: 't1', text: 'Initialize repository' }],
    },
    {
      dayNumber: 7,
      title: 'Python CLI',
      description: 'Build a command-line interface tool in Python with argparse.',
      status: 'completed',
      type: 'regular',
      estimatedTime: '45 min',
      difficulty: 'Beginner',
      checklist: [{ id: 't2', text: 'Build CLI tool' }],
    },
    {
      dayNumber: 12,
      title: 'Build a REST API',
      description: 'Create a REST API with CRUD operations for a student task tracker.',
      status: 'in-progress',
      type: 'comeback',
      estimatedTime: '45 min',
      difficulty: 'Intermediate',
      checklist: [
        { id: '1', text: 'Initialize Project & Framework: Set up Node.js/Express, Python/FastAPI, or the preferred stack.' },
        { id: '2', text: 'Implement CRUD Routes: Create POST, GET, PUT/PATCH, and DELETE routes.' },
        { id: '3', text: 'Mock Database / In-Memory Storage: Use a simple array or mock database.' },
        { id: '4', text: 'Handle API Errors: Include clear 404 and 400 error responses.' },
        { id: '5', text: 'Document Endpoints: Add README or Swagger documentation.' },
        { id: '6', text: 'Push to GitHub: Commit changes and push the repository.' },
      ],
    },
    {
      dayNumber: 18,
      title: 'Databases',
      description: 'Design schemas and integrate database persistence.',
      status: 'upcoming',
      type: 'regular',
      estimatedTime: '60 min',
      difficulty: 'Intermediate',
      checklist: [{ id: 't3', text: 'Design DB schema' }],
    },
  ],
};

export const FIRST_DAY_STATE: AppState = {
  student: {
    name: 'Builder',
    currentDay: 1,
    totalDays: 60,
    currentStreak: 0,
    maxStreak: 0,
    projects: 0,
    githubCommits: 0,
    linkedinPosts: 0,
    missedYesterday: false,
    completedDays: [],
    inProgressDays: [1],
    lockedDays: [2, 3, 4, 5],
  },
  challenge: {
    dayNumber: 1,
    title: 'Git Foundations',
    description: 'Master essential Git commands, commit hygiene, and GitHub repository setup.',
    status: 'in-progress',
    type: 'regular',
    estimatedTime: '30 min',
    difficulty: 'Beginner',
    checklist: [
      { id: '1', text: 'Install Git and configure global user credentials.' },
      { id: '2', text: 'Create a new local repository with git init.' },
      { id: '3', text: 'Make initial commits with clean, descriptive commit messages.' },
      { id: '4', text: 'Create a new repository on GitHub and link remote origin.' },
      { id: '5', text: 'Push code to main branch and verify repo on GitHub.' },
    ],
  },
  milestone: {
    name: '14 Day Builder',
    progress: 0,
    target: 14,
    nextReward: 'Next reward unlocks in 14 days',
  },
  proof: {
    githubSubmitted: false,
    linkedinSubmitted: false,
    proofSubmitted: false,
    githubUrl: '',
    linkedinUrl: '',
    linkedinDraft: `Day 1/60 of the ABTalks Challenge 🚀\n\nToday I set up Git & GitHub to begin my 60-day coding journey.\n\n#BuildInPublic #CodingChallenge #Git`,
    draftVariationIndex: 0,
  },
  allChallenges: [
    {
      dayNumber: 1,
      title: 'Git Foundations',
      description: 'Master essential Git commands, commit hygiene, and GitHub repository setup.',
      status: 'in-progress',
      type: 'regular',
      estimatedTime: '30 min',
      difficulty: 'Beginner',
      checklist: [
        { id: '1', text: 'Install Git and configure global user credentials.' },
        { id: '2', text: 'Create a new local repository with git init.' },
        { id: '3', text: 'Make initial commits with clean, descriptive commit messages.' },
        { id: '4', text: 'Create a new repository on GitHub and link remote origin.' },
        { id: '5', text: 'Push code to main branch and verify repo on GitHub.' },
      ],
    },
    {
      dayNumber: 2,
      title: 'HTML & CSS Layouts',
      description: 'Build responsive layouts with modern CSS flexbox and grid.',
      status: 'upcoming',
      type: 'regular',
      estimatedTime: '45 min',
      difficulty: 'Beginner',
      checklist: [
        { id: '1', text: 'Create clean HTML5 semantic structure.' },
        { id: '2', text: 'Style with modern CSS flexbox and grid.' },
        { id: '3', text: 'Verify responsive layout on mobile viewport.' },
      ],
    },
    {
      dayNumber: 7,
      title: 'Python CLI',
      description: 'Build a command-line interface tool in Python with argparse.',
      status: 'upcoming',
      type: 'regular',
      estimatedTime: '45 min',
      difficulty: 'Beginner',
      checklist: [],
    },
    {
      dayNumber: 12,
      title: 'Build a REST API',
      description: 'Create a REST API with CRUD operations for a student task tracker.',
      status: 'upcoming',
      type: 'regular',
      estimatedTime: '45 min',
      difficulty: 'Intermediate',
      checklist: [],
    },
    {
      dayNumber: 18,
      title: 'Databases',
      description: 'Design schemas and integrate database persistence.',
      status: 'upcoming',
      type: 'regular',
      estimatedTime: '60 min',
      difficulty: 'Intermediate',
      checklist: [],
    },
  ],
};

export const MISSED_DAY_STATE: AppState = NORMAL_STATE;

export const EMPTY_PROFILE_STATE: AppState = FIRST_DAY_STATE;

export function getInitialMockState(): AppState {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const modeParam = (params?.get('mode') || MOCK_MODE).toUpperCase();

  switch (modeParam) {
    case 'NORMAL':
      return NORMAL_STATE;
    case 'MISSED_DAY':
      return MISSED_DAY_STATE;
    case 'EMPTY_PROFILE':
      return EMPTY_PROFILE_STATE;
    case 'FIRST_DAY':
    default:
      return FIRST_DAY_STATE;
  }
}

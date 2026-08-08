import type { ChallengeDay } from '../types';

export const mockChallengeDays: ChallengeDay[] = [
  {
    dayNumber: 1,
    title: 'Git Foundations',
    description: 'Master essential Git commands and repository setup.',
    status: 'Completed',
  },
  {
    dayNumber: 7,
    title: 'Python CLI',
    description: 'Build a command-line interface tool in Python.',
    status: 'Completed',
  },
  {
    dayNumber: 12,
    title: 'Build a REST API',
    description: 'Create a REST API with CRUD operations for a student task tracker.',
    status: 'In Progress',
    isComebackTask: true,
    estimatedDurationMinutes: 45,
    difficulty: 'Intermediate',
    tasks: [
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
    status: 'Upcoming',
  },
];

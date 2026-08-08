import { prisma } from '../db.js';

export async function runCanonicalReset() {
  // 1. Delete all existing records in proper dependency order
  await prisma.proofSubmission.deleteMany();
  await prisma.studentProgress.deleteMany();
  await prisma.taskItem.deleteMany();
  await prisma.challenge.deleteMany();
  await prisma.milestone.deleteMany();
  await prisma.student.deleteMany();

  // 2. Create canonical Student
  const student = await prisma.student.create({
    data: {
      email: 'aryan@abtalks.dev',
      name: 'Aryan',
      currentDay: 12,
      totalDays: 60,
      currentStreak: 11,
      maxStreak: 11,
      projects: 11,
      githubCommits: 19,
      linkedinPosts: 10,
      missedYesterday: true,
    },
  });

  // 3. Create canonical Milestone
  await prisma.milestone.create({
    data: {
      name: '14 Day Builder',
      targetDays: 14,
    },
  });

  // 4. Create Challenges
  const day1 = await prisma.challenge.create({
    data: {
      dayNumber: 1,
      title: 'Git Foundations',
      description: 'Master essential Git commands, commit hygiene, and GitHub repository setup.',
      estimatedTime: '30 min',
      difficulty: 'Beginner',
      type: 'regular',
    },
  });

  const day7 = await prisma.challenge.create({
    data: {
      dayNumber: 7,
      title: 'Python CLI',
      description: 'Build a command-line interface tool in Python with argparse.',
      estimatedTime: '45 min',
      difficulty: 'Beginner',
      type: 'regular',
    },
  });

  const day12 = await prisma.challenge.create({
    data: {
      dayNumber: 12,
      title: 'Build a REST API',
      description: 'Create a REST API with CRUD operations for a student task tracker.',
      estimatedTime: '45 min',
      difficulty: 'Intermediate',
      type: 'comeback',
      tasks: {
        create: [
          { text: 'Initialize Project & Framework: Set up Node.js/Express, Python/FastAPI, or the preferred stack.', orderIndex: 1 },
          { text: 'Implement CRUD Routes: Create POST, GET, PUT/PATCH, and DELETE routes.', orderIndex: 2 },
          { text: 'Mock Database / In-Memory Storage: Use a simple array or mock database.', orderIndex: 3 },
          { text: 'Handle API Errors: Include clear 404 and 400 error responses.', orderIndex: 4 },
          { text: 'Document Endpoints: Add README or Swagger documentation.', orderIndex: 5 },
          { text: 'Push to GitHub: Commit changes and push the repository.', orderIndex: 6 },
        ],
      },
    },
  });

  const day18 = await prisma.challenge.create({
    data: {
      dayNumber: 18,
      title: 'Databases',
      description: 'Design schemas and integrate database persistence.',
      estimatedTime: '60 min',
      difficulty: 'Intermediate',
      type: 'regular',
    },
  });

  // 5. Create Progress Records
  await prisma.studentProgress.createMany({
    data: [
      { studentId: student.id, dayNumber: day1.dayNumber, status: 'completed', completedAt: new Date() },
      { studentId: student.id, dayNumber: day7.dayNumber, status: 'completed', completedAt: new Date() },
      { studentId: student.id, dayNumber: day12.dayNumber, status: 'in-progress' },
      { studentId: student.id, dayNumber: day18.dayNumber, status: 'upcoming' },
    ],
  });

  return student;
}

import { prisma } from '../db.js';

export async function getStudentProfile() {
  const student = await prisma.student.findFirst({
    where: { email: 'aryan@abtalks.dev' },
  });

  if (!student) {
    throw new Error('Student profile not found');
  }

  return student;
}

export async function getFullAppState(mode?: string) {
  const normalizedMode = (mode || '').toUpperCase();

  // TASK 1 & TASK 2: First-Day / Empty Progress Mock State
  if (normalizedMode === 'FIRST_DAY' || normalizedMode === 'EMPTY_PROGRESS') {
    const day1Challenge = await prisma.challenge.findUnique({
      where: { dayNumber: 1 },
      include: { tasks: { orderBy: { orderIndex: 'asc' } } },
    });

    const allChallengesFromDb = await prisma.challenge.findMany({
      orderBy: { dayNumber: 'asc' },
      include: { tasks: { orderBy: { orderIndex: 'asc' } } },
    });

    return {
      student: {
        name: 'Aryan',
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
        lockedDays: [2, 3, 4],
      },
      challenge: day1Challenge
        ? {
            dayNumber: 1,
            title: day1Challenge.title,
            description: day1Challenge.description,
            status: 'in-progress' as const,
            type: 'regular' as const,
            estimatedTime: day1Challenge.estimatedTime,
            difficulty: day1Challenge.difficulty as 'Beginner' | 'Intermediate' | 'Advanced',
            checklist: day1Challenge.tasks.map((t) => ({ id: t.id, text: t.text })),
          }
        : {
            dayNumber: 1,
            title: 'Git Foundations',
            description: 'Master essential Git commands and repository setup.',
            status: 'in-progress' as const,
            type: 'regular' as const,
            estimatedTime: '30 min',
            difficulty: 'Beginner' as const,
            checklist: [],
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
      allChallenges: allChallengesFromDb.map((ch) => ({
        dayNumber: ch.dayNumber,
        title: ch.title,
        description: ch.description,
        status: ch.dayNumber === 1 ? ('in-progress' as const) : ('upcoming' as const),
        type: ch.type as 'regular' | 'comeback',
        estimatedTime: ch.estimatedTime,
        difficulty: ch.difficulty as 'Beginner' | 'Intermediate' | 'Advanced',
        checklist: ch.tasks.map((t) => ({ id: t.id, text: t.text })),
      })),
    };
  }

  // DEFAULT / MISSED_DAY / NORMAL Mode
  const student = await getStudentProfile();

  const progressRecords = await prisma.studentProgress.findMany({
    where: { studentId: student.id },
  });

  const completedDays = progressRecords
    .filter((p) => p.status === 'completed')
    .map((p) => p.dayNumber);

  const inProgressDays = progressRecords
    .filter((p) => p.status === 'in-progress')
    .map((p) => p.dayNumber);

  const lockedDays = [13, 14, 18];

  const activeChallenge = await prisma.challenge.findUnique({
    where: { dayNumber: 12 },
    include: { tasks: { orderBy: { orderIndex: 'asc' } } },
  });

  const day12Proof = await prisma.proofSubmission.findUnique({
    where: {
      studentId_dayNumber: {
        studentId: student.id,
        dayNumber: 12,
      },
    },
  });

  const allChallengesFromDb = await prisma.challenge.findMany({
    orderBy: { dayNumber: 'asc' },
    include: { tasks: { orderBy: { orderIndex: 'asc' } } },
  });

  const milestone = (await prisma.milestone.findFirst()) || {
    name: '14 Day Builder',
    targetDays: 14,
  };

  const milestoneProgress = student.currentStreak;
  const daysRemaining = milestone.targetDays - milestoneProgress;
  const nextReward =
    daysRemaining > 0
      ? `Next reward unlocks in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}`
      : 'Milestone unlocked!';

  const isDay12Completed = completedDays.includes(12);

  return {
    student: {
      name: student.name,
      currentDay: student.currentDay,
      totalDays: student.totalDays,
      currentStreak: student.currentStreak,
      maxStreak: student.maxStreak,
      projects: student.projects,
      githubCommits: student.githubCommits,
      linkedinPosts: student.linkedinPosts,
      missedYesterday: student.missedYesterday,
      completedDays,
      inProgressDays,
      lockedDays,
    },
    challenge: activeChallenge
      ? {
          dayNumber: activeChallenge.dayNumber,
          title: activeChallenge.title,
          description: activeChallenge.description,
          status: isDay12Completed ? ('completed' as const) : ('in-progress' as const),
          type: activeChallenge.type as 'regular' | 'comeback',
          estimatedTime: activeChallenge.estimatedTime,
          difficulty: activeChallenge.difficulty as 'Beginner' | 'Intermediate' | 'Advanced',
          checklist: activeChallenge.tasks.map((t) => ({
            id: t.id,
            text: t.text,
          })),
        }
      : {
          dayNumber: 12,
          title: 'Build a REST API',
          description: 'Create a REST API with CRUD operations for a student task tracker.',
          status: 'in-progress' as const,
          type: 'comeback' as const,
          estimatedTime: '45 min',
          difficulty: 'Intermediate' as const,
          checklist: [],
        },
    milestone: {
      name: milestone.name,
      progress: milestoneProgress,
      target: milestone.targetDays,
      nextReward,
    },
    proof: {
      githubSubmitted: !!day12Proof?.githubUrl,
      linkedinSubmitted: !!day12Proof?.linkedinUrl,
      proofSubmitted: !!day12Proof,
      githubUrl: day12Proof?.githubUrl || '',
      linkedinUrl: day12Proof?.linkedinUrl || '',
      linkedinDraft:
        day12Proof?.autoBragDraft ||
        `Day 12/60 of the ABTalks Challenge 🚀\n\nToday I built a REST API for a student task tracker with CRUD operations, structured JSON responses, and error handling.\n\nAnother day of turning what I learn into something I can actually show.\n\n#BuildInPublic #CodingChallenge #WebDevelopment`,
      draftVariationIndex: 0,
    },
    allChallenges: allChallengesFromDb.map((ch) => {
      const prog = progressRecords.find((p) => p.dayNumber === ch.dayNumber);
      return {
        dayNumber: ch.dayNumber,
        title: ch.title,
        description: ch.description,
        status: (prog?.status || 'upcoming') as 'completed' | 'in-progress' | 'upcoming',
        type: ch.type as 'regular' | 'comeback',
        estimatedTime: ch.estimatedTime,
        difficulty: ch.difficulty as 'Beginner' | 'Intermediate' | 'Advanced',
        checklist: ch.tasks.map((t) => ({ id: t.id, text: t.text })),
      };
    }),
  };
}

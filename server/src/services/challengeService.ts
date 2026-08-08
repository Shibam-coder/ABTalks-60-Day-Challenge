import { prisma } from '../db.js';
import { getStudentProfile } from './studentService.js';

export async function getAllChallenges() {
  const student = await getStudentProfile();

  const progressRecords = await prisma.studentProgress.findMany({
    where: { studentId: student.id },
  });

  const challenges = await prisma.challenge.findMany({
    orderBy: { dayNumber: 'asc' },
    include: { tasks: { orderBy: { orderIndex: 'asc' } } },
  });

  return challenges.map((ch) => {
    const prog = progressRecords.find((p) => p.dayNumber === ch.dayNumber);
    return {
      dayNumber: ch.dayNumber,
      title: ch.title,
      description: ch.description,
      status: (prog?.status || 'upcoming') as 'completed' | 'in-progress' | 'upcoming',
      type: ch.type,
      estimatedTime: ch.estimatedTime,
      difficulty: ch.difficulty,
      checklist: ch.tasks.map((t) => ({ id: t.id, text: t.text })),
    };
  });
}

export async function getChallengeByDay(dayNumber: number) {
  const challenge = await prisma.challenge.findUnique({
    where: { dayNumber },
    include: { tasks: { orderBy: { orderIndex: 'asc' } } },
  });

  if (!challenge) {
    throw new Error(`Challenge for Day ${dayNumber} not found`);
  }

  const student = await getStudentProfile();
  const prog = await prisma.studentProgress.findUnique({
    where: {
      studentId_dayNumber: {
        studentId: student.id,
        dayNumber,
      },
    },
  });

  return {
    dayNumber: challenge.dayNumber,
    title: challenge.title,
    description: challenge.description,
    status: (prog?.status || 'upcoming') as 'completed' | 'in-progress' | 'upcoming',
    type: challenge.type,
    estimatedTime: challenge.estimatedTime,
    difficulty: challenge.difficulty,
    checklist: challenge.tasks.map((t) => ({ id: t.id, text: t.text })),
  };
}

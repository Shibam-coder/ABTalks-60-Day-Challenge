import { prisma } from '../db.js';
import { getStudentProfile, getFullAppState } from './studentService.js';

export async function submitDayProof(
  dayNumber: number,
  payload: { githubUrl: string; linkedinUrl: string; autoBragDraft?: string }
) {
  const student = await getStudentProfile();

  // Create or update ProofSubmission
  await prisma.proofSubmission.upsert({
    where: {
      studentId_dayNumber: {
        studentId: student.id,
        dayNumber,
      },
    },
    create: {
      studentId: student.id,
      dayNumber,
      githubUrl: payload.githubUrl,
      linkedinUrl: payload.linkedinUrl,
      autoBragDraft: payload.autoBragDraft || '',
    },
    update: {
      githubUrl: payload.githubUrl,
      linkedinUrl: payload.linkedinUrl,
      autoBragDraft: payload.autoBragDraft || '',
    },
  });

  // Update StudentProgress to completed
  await prisma.studentProgress.upsert({
    where: {
      studentId_dayNumber: {
        studentId: student.id,
        dayNumber,
      },
    },
    create: {
      studentId: student.id,
      dayNumber,
      status: 'completed',
      completedAt: new Date(),
    },
    update: {
      status: 'completed',
      completedAt: new Date(),
    },
  });

  // Update Student metrics and clear missedYesterday flag
  const isAlreadyCompleted = student.currentStreak >= 12;

  if (!isAlreadyCompleted) {
    await prisma.student.update({
      where: { id: student.id },
      data: {
        currentStreak: student.currentStreak + 1,
        maxStreak: Math.max(student.maxStreak, student.currentStreak + 1),
        projects: student.projects + 1,
        githubCommits: student.githubCommits + 1,
        linkedinPosts: student.linkedinPosts + 1,
        missedYesterday: false,
      },
    });
  } else {
    await prisma.student.update({
      where: { id: student.id },
      data: {
        missedYesterday: false,
      },
    });
  }

  return await getFullAppState();
}

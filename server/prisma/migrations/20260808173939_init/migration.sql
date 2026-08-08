-- CreateTable
CREATE TABLE "Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "currentDay" INTEGER NOT NULL DEFAULT 12,
    "totalDays" INTEGER NOT NULL DEFAULT 60,
    "currentStreak" INTEGER NOT NULL DEFAULT 11,
    "maxStreak" INTEGER NOT NULL DEFAULT 11,
    "projects" INTEGER NOT NULL DEFAULT 11,
    "githubCommits" INTEGER NOT NULL DEFAULT 19,
    "linkedinPosts" INTEGER NOT NULL DEFAULT 10,
    "missedYesterday" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Challenge" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "dayNumber" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "estimatedTime" TEXT NOT NULL DEFAULT '45 min',
    "difficulty" TEXT NOT NULL DEFAULT 'Intermediate',
    "type" TEXT NOT NULL DEFAULT 'regular',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "TaskItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "challengeId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "orderIndex" INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT "TaskItem_challengeId_fkey" FOREIGN KEY ("challengeId") REFERENCES "Challenge" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "StudentProgress" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'upcoming',
    "completedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "StudentProgress_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "StudentProgress_dayNumber_fkey" FOREIGN KEY ("dayNumber") REFERENCES "Challenge" ("dayNumber") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProofSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "dayNumber" INTEGER NOT NULL,
    "githubUrl" TEXT NOT NULL,
    "linkedinUrl" TEXT NOT NULL,
    "autoBragDraft" TEXT NOT NULL,
    "submittedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ProofSubmission_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProofSubmission_dayNumber_fkey" FOREIGN KEY ("dayNumber") REFERENCES "Challenge" ("dayNumber") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Milestone" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "targetDays" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "Student_email_key" ON "Student"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Challenge_dayNumber_key" ON "Challenge"("dayNumber");

-- CreateIndex
CREATE UNIQUE INDEX "StudentProgress_studentId_dayNumber_key" ON "StudentProgress"("studentId", "dayNumber");

-- CreateIndex
CREATE UNIQUE INDEX "ProofSubmission_studentId_dayNumber_key" ON "ProofSubmission"("studentId", "dayNumber");

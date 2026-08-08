import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { StreakTracker } from '../components/streak/StreakTracker';
import { ComebackCard } from '../components/cards/ComebackCard';
import { MissionCard } from '../components/cards/MissionCard';
import { ProgressRingCard } from '../components/progress/ProgressRingCard';
import { MilestoneCard } from '../components/progress/MilestoneCard';
import { ProofOfWorkGrid } from '../components/progress/ProofOfWorkGrid';
import { BuilderJourneyTimeline } from '../components/journey/BuilderJourneyTimeline';

import { mockStudent, mockProofOfWork } from '../data/student';
import { mockMilestones } from '../data/milestones';
import { mockChallengeDays } from '../data/challenges';

export const DashboardPage: React.FC = () => {
  return (
    <MainLayout showTopBar={true} showBottomNav={true}>
      <div className="pt-[24px] px-margin-mobile flex flex-col gap-lg max-w-[390px] mx-auto w-full">
        {/* Section 1: Greeting */}
        <section className="flex flex-col gap-xs mt-sm">
          <h2 className="font-headline-xl text-headline-xl text-on-background">
            Good evening, {mockStudent.name}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Day {mockStudent.currentDay} is waiting. Let’s get back on track.
          </p>
        </section>

        {/* Section 2: Streak Tracker */}
        <StreakTracker
          currentStreak={mockStudent.currentStreak}
          currentDay={mockStudent.currentDay}
        />

        {/* Section 3: Comeback Mode Card */}
        <ComebackCard />

        {/* Section 4: Today's Mission */}
        <MissionCard
          dayNumber={12}
          description="Build a REST API for a student task tracker"
          isComebackTask={true}
        />

        {/* Section 5: Bento Grid Area */}
        <section className="grid grid-cols-2 gap-sm">
          <ProgressRingCard
            currentDay={mockStudent.currentDay}
            totalDays={mockStudent.totalDays}
            percentage={20}
          />
          <MilestoneCard
            title={mockMilestones[0].title}
            currentDays={mockMilestones[0].currentDays}
            targetDays={mockMilestones[0].targetDays}
            rewardText={mockMilestones[0].rewardText}
          />
          <ProofOfWorkGrid
            currentStreak={mockStudent.currentStreak}
            completedProjects={mockProofOfWork.completedProjects}
            githubCommits={mockProofOfWork.githubCommits}
            linkedInPosts={mockProofOfWork.linkedInPosts}
          />
        </section>

        {/* Section 6: Builder Journey */}
        <BuilderJourneyTimeline challenges={mockChallengeDays} />
      </div>
    </MainLayout>
  );
};

export default DashboardPage;

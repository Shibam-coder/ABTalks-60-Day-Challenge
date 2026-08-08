import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { StreakTracker } from '../components/streak/StreakTracker';
import { ComebackCard } from '../components/cards/ComebackCard';
import { MissionCard } from '../components/cards/MissionCard';
import { ProgressRingCard } from '../components/progress/ProgressRingCard';
import { MilestoneCard } from '../components/progress/MilestoneCard';
import { ProofOfWorkGrid } from '../components/progress/ProofOfWorkGrid';
import { BuilderJourneyTimeline } from '../components/journey/BuilderJourneyTimeline';

import { useAppContext } from '../context';

export const DashboardPage: React.FC = () => {
  const { state } = useAppContext();
  const { student, challenge, milestone } = state;

  const isFirstDay = student.currentStreak === 0 && student.completedDays.length === 0;

  return (
    <MainLayout showTopBar={true} showBottomNav={true}>
      <div className="pt-[24px] px-margin-mobile flex flex-col gap-lg max-w-[390px] mx-auto w-full animate-page-enter">
        {/* Section 1: Greeting */}
        <section className="flex flex-col gap-xs mt-sm">
          <h2 className="font-headline-xl text-headline-xl text-on-background">
            {isFirstDay ? 'Welcome, Builder.' : `Good evening, ${student.name}`}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {isFirstDay
              ? 'Your 60-day journey starts today.'
              : `Day ${student.currentDay} is waiting. Let’s get back on track.`}
          </p>
        </section>

        {/* Section 2: Streak Tracker */}
        <StreakTracker
          currentStreak={student.currentStreak}
          currentDay={student.currentDay}
        />

        {/* Section 3: Comeback Mode Card */}
        {student.missedYesterday && <ComebackCard />}

        {/* Section 4: Today's Mission */}
        <MissionCard
          dayNumber={challenge.dayNumber}
          description={challenge.description}
          isComebackTask={challenge.type === 'comeback'}
        />

        {/* Section 5: Bento Grid Area */}
        <section className="grid grid-cols-2 gap-sm">
          <ProgressRingCard
            currentDay={student.currentDay}
            totalDays={student.totalDays}
            percentage={Math.round((student.currentDay / student.totalDays) * 100)}
          />
          <MilestoneCard
            title={milestone.name}
            currentDays={milestone.progress}
            targetDays={milestone.target}
            rewardText={milestone.nextReward}
          />
          <ProofOfWorkGrid
            currentStreak={student.currentStreak}
            completedProjects={student.projects}
            githubCommits={student.githubCommits}
            linkedInPosts={student.linkedinPosts}
          />
        </section>

        {/* Section 6: Builder Journey */}
        <BuilderJourneyTimeline />
      </div>
    </MainLayout>
  );
};

export default DashboardPage;

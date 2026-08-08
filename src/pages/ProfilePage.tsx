import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { useAppContext } from '../context';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { student, challenge } = state;

  const isFirstDay = student.completedDays.length === 0;
  const isProofEmpty = student.projects === 0 && student.githubCommits === 0 && student.linkedinPosts === 0;
  const progressPercentage = Math.round((student.currentDay / student.totalDays) * 100);
  const initial = (student.name || 'B').charAt(0).toUpperCase();

  const handleContinue = () => {
    navigate('/day/12');
  };

  return (
    <MainLayout showTopBar={true} showBottomNav={true}>
      <div className="pt-[24px] px-margin-mobile flex flex-col gap-lg max-w-[390px] mx-auto w-full pb-12 animate-page-enter">
        {/* 1. Profile Header */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col items-center text-center gap-sm shadow-md hover-card-glow">
          <span className="font-label-sm text-label-sm text-primary font-mono opacity-80 self-start">
            // BUILDER PROFILE
          </span>

          <div className="w-20 h-20 rounded-full border-2 border-primary bg-primary/10 shadow-[0_0_16px_rgba(45,212,191,0.3)] flex items-center justify-center text-primary text-headline-xl font-bold mt-xs">
            {initial}
          </div>

          <h2 className="font-headline-xl text-headline-xl text-on-background">
            {student.name}
          </h2>

          <p className="font-body-md text-body-md text-on-surface-variant max-w-[280px]">
            {isFirstDay
              ? 'Your builder profile starts with your first build.'
              : 'Building in public for 60 days.'}
          </p>
        </section>

        {/* 2. Builder Stats Grid */}
        <section className="grid grid-cols-2 gap-sm">
          <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs hover-card-glow">
            <span className="font-headline-md text-headline-md text-primary font-bold">
              {student.completedDays.length}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              Days Completed
            </span>
          </div>

          <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs hover-card-glow">
            <span className="font-headline-md text-headline-md text-tertiary-container flex items-center gap-xs font-bold animate-streak-glow">
              🔥 {student.currentStreak}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              Current Streak
            </span>
          </div>

          <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs hover-card-glow">
            <span className="font-headline-md text-headline-md text-primary font-bold">
              {student.projects}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              Projects
            </span>
          </div>

          <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs hover-card-glow">
            <span className="font-headline-md text-headline-md text-primary font-bold">
              {student.githubCommits}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              GitHub Commits
            </span>
          </div>

          <div className="col-span-2 bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs hover-card-glow">
            <span className="font-headline-md text-headline-md text-primary font-bold">
              {student.linkedinPosts}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              LinkedIn Posts Published
            </span>
          </div>
        </section>

        {/* 3. Builder Progress Bar */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-sm hover-card-glow">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-mono">
              60-DAY COMMITMENT
            </span>
            <span className="font-label-md text-label-md text-primary font-bold">
              Day {student.currentDay} / 60
            </span>
          </div>

          <div className="w-full bg-surface-container rounded-full h-3 overflow-hidden border border-outline-variant">
            <div
              className="bg-primary h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(45,212,191,0.6)]"
              style={{ width: `${Math.max(progressPercentage, 5)}%` }}
            />
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant opacity-80">
            Progress toward becoming a consistent builder.
          </p>
        </section>

        {/* 4. Proof of Work Section */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-md hover-card-glow">
          <h3 className="font-label-sm text-label-sm text-primary font-mono opacity-80">
            // PROOF OF WORK
          </h3>

          {isProofEmpty ? (
            <div className="bg-surface-container rounded-xl p-lg border border-outline-variant flex flex-col items-center text-center gap-xs">
              <span className="text-[28px] mb-xs">📦</span>
              <h4 className="font-headline-md text-headline-md text-on-background font-bold">
                Nothing built yet.
              </h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[260px] opacity-80">
                Complete your first challenge and your proof of work will start taking shape.
              </p>
              <button
                type="button"
                onClick={handleContinue}
                className="mt-sm bg-primary-container text-on-primary-container font-label-md text-label-md font-bold px-md py-sm rounded-full hover:bg-primary transition-all active:scale-95 cursor-pointer touch-target shadow-md"
              >
                Start Your First Build →
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-sm">
              <div className="flex items-center justify-between p-sm bg-surface-container rounded-lg border border-outline-variant">
                <span className="font-body-md text-body-md text-on-background flex items-center gap-xs">
                  📦 Completed Projects
                </span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {student.projects}
                </span>
              </div>

              <div className="flex items-center justify-between p-sm bg-surface-container rounded-lg border border-outline-variant">
                <span className="font-body-md text-body-md text-on-background flex items-center gap-xs">
                  💻 GitHub Commits
                </span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {student.githubCommits}
                </span>
              </div>

              <div className="flex items-center justify-between p-sm bg-surface-container rounded-lg border border-outline-variant">
                <span className="font-body-md text-body-md text-on-background flex items-center gap-xs">
                  🚀 LinkedIn Posts
                </span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {student.linkedinPosts}
                </span>
              </div>
            </div>
          )}
        </section>

        {/* 5. Builder Journey Summary */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-sm hover-card-glow">
          <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-mono">
            JOURNEY SUMMARY
          </h3>

          <div className="grid grid-cols-2 gap-sm text-body-sm pt-xs">
            <div className="flex justify-between border-b border-outline-variant/40 pb-xs">
              <span className="text-on-surface-variant">Started</span>
              <span className="text-on-background font-semibold">Day 1</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/40 pb-xs">
              <span className="text-on-surface-variant">Current Day</span>
              <span className="text-on-background font-semibold">Day {student.currentDay}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/40 pb-xs">
              <span className="text-on-surface-variant">Completed Builds</span>
              <span className="text-primary font-semibold">{student.completedDays.length}</span>
            </div>
            <div className="flex justify-between border-b border-outline-variant/40 pb-xs">
              <span className="text-on-surface-variant">Current Streak</span>
              <span className="text-tertiary-container font-semibold">{student.currentStreak} Days</span>
            </div>
          </div>
        </section>

        {/* 6. Current Challenge Card */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-xs hover-card-glow">
          <span className="font-label-sm text-label-sm text-primary font-mono opacity-80">
            DAY {student.currentDay} / 60
          </span>

          <h4 className="font-headline-md text-headline-md text-on-background">
            {challenge.title}
          </h4>

          <button
            type="button"
            onClick={handleContinue}
            className="group w-full mt-md bg-transparent border border-primary text-primary rounded-lg py-md px-lg font-label-md text-label-md font-bold flex items-center justify-center gap-sm transition-all hover:bg-primary/10 active:scale-95 cursor-pointer touch-target"
          >
            <span>{isFirstDay ? 'Start Your First Build' : 'Continue building'}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </section>
      </div>
    </MainLayout>
  );
};

export default ProfilePage;

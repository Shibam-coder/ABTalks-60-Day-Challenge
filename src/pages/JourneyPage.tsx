import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { useAppContext } from '../context';

export const JourneyPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { student, challenge, milestone, allChallenges } = state;

  const isFirstDay = student.completedDays.length === 0;
  const progressPercentage = Math.round((student.currentDay / student.totalDays) * 100);

  const handleContinue = () => {
    navigate('/day/12');
  };

  return (
    <MainLayout showTopBar={true} showBottomNav={true}>
      <div className="pt-[24px] px-margin-mobile flex flex-col gap-lg max-w-[390px] mx-auto w-full pb-12 animate-page-enter">
        {/* 1. Header */}
        <section className="flex flex-col gap-xs mt-sm">
          <span className="font-label-sm text-label-sm text-primary font-mono opacity-80">
            // YOUR JOURNEY
          </span>
          <h2 className="font-headline-xl text-headline-xl text-on-background">
            60 Days. One Builder.
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Track your progress through the 60-day challenge and build a visible, verifiable record of work.
          </p>
        </section>

        {/* 2. Current Progress Card */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg shadow-md flex flex-col gap-md hover-card-glow">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
              Overall Progress
            </span>
            <span className="font-label-md text-label-md text-primary font-bold">
              {progressPercentage}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-surface-container rounded-full h-3 overflow-hidden border border-outline-variant">
            <div
              className="bg-primary h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(45,212,191,0.6)]"
              style={{ width: `${Math.max(progressPercentage, 5)}%` }}
            />
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-xs pt-xs border-t border-outline-variant/50 text-center">
            <div className="flex flex-col items-center">
              <span className="font-headline-md text-headline-md text-on-background">
                Day {student.currentDay}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">of 60</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-headline-md text-headline-md text-tertiary-container flex items-center gap-xs">
                🔥 {student.currentStreak}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Day Streak</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-headline-md text-headline-md text-primary">
                {student.completedDays.length}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">Builds</span>
            </div>
          </div>
        </section>

        {/* 3. Current Day Highlight */}
        <section className="bg-surface-container-high rounded-[24px] border-2 border-primary p-lg relative shadow-[0_0_20px_rgba(45,212,191,0.15)] flex flex-col gap-sm hover-card-glow">
          <div className="flex items-center justify-between">
            <span className="bg-primary/20 border border-primary/40 text-primary font-label-sm text-label-sm px-sm py-xs rounded-full flex items-center gap-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {student.missedYesterday ? 'Comeback Build' : "You're Here"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
              Day {challenge.dayNumber}
            </span>
          </div>

          <h3 className="font-headline-lg text-headline-lg text-on-background">
            {challenge.title}
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {challenge.description}
          </p>

          <button
            type="button"
            onClick={handleContinue}
            className="group w-full mt-sm bg-primary-container text-on-primary-container rounded-lg py-md px-lg font-label-md text-label-md font-bold flex items-center justify-center gap-sm transition-all hover:bg-primary active:scale-95 cursor-pointer touch-target shadow-md"
          >
            <span>{isFirstDay ? 'Start Your First Build' : `Continue Day ${challenge.dayNumber}`}</span>
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
        </section>

        {/* 4. Journey Timeline */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-md hover-card-glow">
          <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-mono">
            // CHALLENGE TIMELINE
          </h3>

          <div className="relative border-l-2 border-outline-variant ml-sm flex flex-col gap-xl pl-lg pb-sm">
            {allChallenges.map((ch) => {
              const isCompleted = student.completedDays.includes(ch.dayNumber);
              const isInProgress = student.inProgressDays.includes(ch.dayNumber);

              return (
                <div
                  key={ch.dayNumber}
                  onClick={() => (isInProgress || isCompleted) && handleContinue()}
                  className={`relative transition-all duration-200 ${
                    isInProgress ? 'cursor-pointer group' : isCompleted ? 'cursor-pointer' : 'opacity-60'
                  }`}
                >
                  {/* Timeline Dot */}
                  {isInProgress ? (
                    <div className="absolute -left-[32px] top-1/2 -translate-y-1/2 w-5 h-5 bg-background rounded-full ring-4 ring-surface-container-high border-2 border-primary shadow-[0_0_8px_rgba(45,212,191,0.6)] flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    </div>
                  ) : isCompleted ? (
                    <div className="absolute -left-[30px] top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full ring-4 ring-surface-container-high flex items-center justify-center text-on-primary text-[10px] font-bold animate-check-pop">
                      ✓
                    </div>
                  ) : (
                    <div className="absolute -left-[30px] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface-variant rounded-full ring-4 ring-surface-container-high border border-outline-variant flex items-center justify-center text-[10px] text-on-surface-variant">
                      🔒
                    </div>
                  )}

                  {/* Node Content */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant font-mono block">
                        DAY {ch.dayNumber < 10 ? `0${ch.dayNumber}` : ch.dayNumber}
                      </span>
                      <h4
                        className={`font-headline-md text-headline-md ${
                          isInProgress
                            ? 'text-primary font-bold group-hover:underline'
                            : isCompleted
                            ? 'text-on-background'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {ch.title}
                      </h4>
                    </div>

                    <span
                      className={`font-label-sm text-label-sm px-sm py-xs rounded-full font-semibold ${
                        isCompleted
                          ? 'bg-primary/10 text-primary border border-primary/30'
                          : isInProgress
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-variant text-on-surface-variant'
                      }`}
                    >
                      {isCompleted ? 'Completed' : isInProgress ? 'In Progress' : 'Locked'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Milestone Card */}
        <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg flex flex-col gap-sm hover-card-glow">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-mono">
              NEXT MILESTONE
            </span>
            <span className="font-headline-md text-headline-md text-tertiary-container">🏆</span>
          </div>

          <h3 className="font-headline-lg text-headline-lg text-on-background">
            {milestone.name}
          </h3>

          <div className="flex items-center justify-between text-body-md font-semibold">
            <span className="text-on-background">Progress</span>
            <span className="text-primary">{milestone.progress} / {milestone.target} days</span>
          </div>

          <div className="w-full bg-surface-container rounded-full h-2.5 overflow-hidden border border-outline-variant">
            <div
              className="bg-primary h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(45,212,191,0.5)]"
              style={{ width: `${(milestone.progress / milestone.target) * 100}%` }}
            />
          </div>

          <p className="font-body-sm text-body-sm text-on-surface-variant opacity-80 mt-xs">
            {milestone.nextReward}
          </p>
        </section>

        {/* 6. Motivational Microcopy */}
        <section className="bg-surface-container rounded-xl p-md border border-outline-variant text-center flex flex-col gap-xs hover-card-glow">
          <p className="font-body-md text-body-md text-on-background italic font-medium">
            "You don't need a perfect streak. You need another completed build."
          </p>
          <span className="font-label-sm text-label-sm text-primary font-mono opacity-80">
            // ABTalks Momentum Philosophy
          </span>
        </section>
      </div>
    </MainLayout>
  );
};

export default JourneyPage;

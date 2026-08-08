import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context';
import type { ChallengeDay, ChallengeState } from '../../types';

interface BuilderJourneyTimelineProps {
  challenges?: ChallengeDay[];
}

export const BuilderJourneyTimeline: React.FC<BuilderJourneyTimelineProps> = (props) => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const isCompletedEmpty = state.student.completedDays.length === 0;

  const challengesList: ChallengeDay[] = props.challenges ?? state.allChallenges.map((c: ChallengeState) => ({
    dayNumber: c.dayNumber,
    title: c.title,
    description: c.description,
    status: c.status === 'completed' ? 'Completed' as const : c.status === 'in-progress' ? 'In Progress' as const : 'Upcoming' as const,
  }));

  const handleDayClick = (dayNumber: number) => {
    if (dayNumber === 12 || dayNumber === 1) {
      navigate('/day/12');
    }
  };

  return (
    <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg">
      <h3 className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-lg">
        Builder Journey
      </h3>

      {isCompletedEmpty && (
        <div className="bg-background rounded-xl p-md border border-outline-variant mb-lg flex flex-col gap-xs">
          <h4 className="font-label-md text-label-md text-primary font-bold">
            Your journey starts here.
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            Complete Day 1 and your first build will appear in your Builder Journey.
          </p>
        </div>
      )}

      <div className="relative border-l-2 border-outline-variant ml-sm flex flex-col gap-xl pl-lg pb-md">
        {challengesList.map((challenge: ChallengeDay) => {
          const isCompleted = challenge.status === 'Completed';
          const isInProgress = challenge.status === 'In Progress';
          const isUpcoming = challenge.status === 'Upcoming';

          return (
            <div
              key={challenge.dayNumber}
              onClick={() => handleDayClick(challenge.dayNumber)}
              className={`relative ${
                isInProgress ? 'cursor-pointer group' : isUpcoming ? 'opacity-50' : ''
              }`}
            >
              {/* Node Indicator Dot */}
              {isInProgress ? (
                <div className="absolute -left-[32px] top-1/2 -translate-y-1/2 w-5 h-5 bg-background rounded-full ring-4 ring-surface-container-high border-2 border-primary shadow-[0_0_8px_rgba(45,212,191,0.5)] flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                </div>
              ) : (
                <div className="absolute -left-[30px] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface-variant rounded-full ring-4 ring-surface-container-high border-2 border-outline-variant flex items-center justify-center">
                  {isCompleted && <div className="w-2 h-2 bg-primary rounded-full" />}
                </div>
              )}

              {/* Node Content */}
              {isInProgress ? (
                <div>
                  <span className="font-headline-md text-headline-md text-primary block group-hover:underline">
                    Day {challenge.dayNumber}
                  </span>
                  <span className="font-label-sm text-label-sm text-primary opacity-80 flex items-center gap-xs">
                    In Progress
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </span>
                </div>
              ) : isCompleted ? (
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Day {challenge.dayNumber}{' '}
                  <span className="text-[12px] opacity-70 ml-2">(Completed)</span>
                </span>
              ) : (
                <span className="font-body-md text-body-md text-on-surface-variant flex items-center gap-sm">
                  Day {challenge.dayNumber}
                  <span
                    className="material-symbols-outlined text-[14px]"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

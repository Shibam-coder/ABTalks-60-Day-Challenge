import React from 'react';
import { useAppContext } from '../../context';

interface StreakTrackerProps {
  currentStreak?: number;
  currentDay?: number;
}

export const StreakTracker: React.FC<StreakTrackerProps> = (props) => {
  const { state } = useAppContext();
  const currentStreak = props.currentStreak ?? state.student.currentStreak;
  const currentDay = props.currentDay ?? state.student.currentDay;
  const isDay12Completed = state.student.completedDays.includes(12);
  const isFirstDay = currentDay === 1 && currentStreak === 0;

  return (
    <section className="flex flex-col gap-sm">
      <div className="flex items-center justify-between">
        <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
          Journey Tracker
        </span>
        <span className="font-label-md text-label-md text-tertiary-container flex items-center gap-xs">
          <span
            className="material-symbols-outlined text-[16px]"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            local_fire_department
          </span>
          {currentStreak} Day Streak
        </span>
      </div>

      <div className="relative -mx-margin-mobile">
        {/* Left fade gradient overlay */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />

        <div className="flex gap-md overflow-x-auto snap-x snap-mandatory hide-scrollbar smooth-scroll pb-xs pt-xs px-margin-mobile">
          {isFirstDay ? (
            <>
              {/* Day 1 Active */}
              <div className="flex flex-col items-center gap-xs snap-center shrink-0 relative">
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
                <div className="w-[56px] h-[56px] rounded-full border-2 border-primary bg-surface-container-high shadow-[0_0_12px_rgba(45,212,191,0.2)] flex items-center justify-center text-on-background">
                  <span
                    className="material-symbols-outlined text-[28px]"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    today
                  </span>
                </div>
                <span className="font-label-md text-label-md text-primary font-bold">Day 1</span>
              </div>

              {/* Day 2 Locked */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-40">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 2</span>
              </div>

              {/* Day 3 Locked */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-40">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 3</span>
              </div>

              {/* Day 4 Locked */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-40 pr-4">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 4</span>
              </div>
            </>
          ) : (
            <>
              {/* Days 8-10 Completed */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-70">
                <div className="w-12 h-12 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    directions_run
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 8</span>
              </div>

              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-80">
                <div className="w-12 h-12 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    directions_run
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 9</span>
              </div>

              <div className="flex flex-col items-center gap-xs snap-start shrink-0">
                <div className="w-12 h-12 rounded-full border border-primary bg-primary/10 flex items-center justify-center text-primary">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    directions_run
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 10</span>
              </div>

              {/* Day 11 Missed (Campfire) */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 relative">
                <div className="w-12 h-12 rounded-full border border-tertiary-container bg-tertiary-container/10 flex items-center justify-center text-tertiary-container animate-campfire">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    local_fire_department
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-tertiary-container font-semibold">Day 11</span>
              </div>

              {/* Day 12 Today */}
              {isDay12Completed ? (
                <div className="flex flex-col items-center gap-xs snap-center shrink-0">
                  <div className="w-[56px] h-[56px] rounded-full border-2 border-primary bg-primary/20 shadow-[0_0_12px_rgba(45,212,191,0.4)] flex items-center justify-center text-primary">
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ fontVariationSettings: '"FILL" 1' }}
                    >
                      directions_run
                    </span>
                  </div>
                  <span className="font-label-md text-label-md text-primary font-bold">Day 12</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-xs snap-center shrink-0 relative">
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
                  <div className="w-[56px] h-[56px] rounded-full border-2 border-primary bg-surface-container-high shadow-[0_0_12px_rgba(45,212,191,0.2)] flex items-center justify-center text-on-background">
                    <span
                      className="material-symbols-outlined text-[28px]"
                      style={{ fontVariationSettings: '"FILL" 0' }}
                    >
                      today
                    </span>
                  </div>
                  <span className="font-label-md text-label-md text-primary font-bold">Day {currentDay}</span>
                </div>
              )}

              {/* Day 13 Locked */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-40">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 13</span>
              </div>

              {/* Day 14 Locked */}
              <div className="flex flex-col items-center gap-xs snap-start shrink-0 opacity-40 pr-4">
                <div className="w-12 h-12 rounded-full border border-outline-variant bg-surface flex items-center justify-center text-on-surface-variant">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: '"FILL" 0' }}
                  >
                    lock
                  </span>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">Day 14</span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

import React from 'react';

interface MilestoneCardProps {
  title?: string;
  currentDays?: number;
  targetDays?: number;
  rewardText?: string;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = ({
  title = '14 Day Builder',
  currentDays = 11,
  targetDays = 14,
  rewardText = 'Next reward unlocks in 3 days',
}) => {
  const percentage = Math.min(100, Math.round((currentDays / targetDays) * 100));

  return (
    <div className="bg-surface-container-high rounded-[20px] border border-outline-variant p-md flex flex-col justify-between aspect-square">
      <div>
        <div className="flex justify-between items-start">
          <span className="font-label-sm text-label-sm text-on-surface-variant">Next Milestone</span>
          <span className="text-[16px]">🏆</span>
        </div>
        <h4 className="font-headline-md text-headline-md text-on-background mt-xs leading-tight">
          {title}
        </h4>
      </div>
      <div className="mt-auto">
        <div className="flex justify-between items-center mb-xs">
          <span className="font-label-sm text-label-sm text-primary">
            {currentDays} / {targetDays} days
          </span>
        </div>
        <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <p className="font-label-sm text-[10px] text-on-surface-variant mt-sm leading-tight opacity-80">
          {rewardText}
        </p>
      </div>
    </div>
  );
};

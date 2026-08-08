import React from 'react';
import { useAppContext } from '../../context';

interface MilestoneCardProps {
  title?: string;
  currentDays?: number;
  targetDays?: number;
  rewardText?: string;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = (props) => {
  const { state } = useAppContext();
  const title = props.title ?? state.milestone.name;
  const currentDays = props.currentDays ?? state.milestone.progress;
  const targetDays = props.targetDays ?? state.milestone.target;
  const rewardText = props.rewardText ?? state.milestone.nextReward;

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

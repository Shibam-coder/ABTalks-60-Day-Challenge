import React from 'react';
import { useAppContext } from '../../context';

interface ProgressRingCardProps {
  currentDay?: number;
  totalDays?: number;
  percentage?: number;
}

export const ProgressRingCard: React.FC<ProgressRingCardProps> = (props) => {
  const { state } = useAppContext();
  const currentDay = props.currentDay ?? state.student.currentDay;
  const totalDays = props.totalDays ?? state.student.totalDays;
  const percentage = props.percentage ?? Math.round((currentDay / totalDays) * 100);

  const circumference = 251.2;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-surface-container-high rounded-[20px] border border-outline-variant p-md flex flex-col items-center justify-center relative aspect-square">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle
            className="text-surface-variant stroke-current"
            cx="50"
            cy="50"
            fill="transparent"
            r="40"
            strokeWidth="8"
          />
          <circle
            className="text-primary stroke-current progress-ring__circle drop-shadow-[0_0_4px_rgba(45,212,191,0.5)]"
            cx="50"
            cy="50"
            fill="transparent"
            r="40"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            strokeWidth="8"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="font-headline-lg text-headline-lg text-on-background">{percentage}%</span>
        </div>
      </div>
      <span className="font-label-sm text-label-sm text-on-surface-variant mt-sm">
        Day {currentDay} of {totalDays}
      </span>
    </div>
  );
};

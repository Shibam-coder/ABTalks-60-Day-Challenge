import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context';

interface MissionCardProps {
  dayNumber?: number;
  title?: string;
  description?: string;
  isComebackTask?: boolean;
}

export const MissionCard: React.FC<MissionCardProps> = (props) => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const dayNumber = props.dayNumber ?? state.challenge.dayNumber;
  const description = props.description ?? state.challenge.description;
  const isComebackTask = props.isComebackTask ?? (state.challenge.type === 'comeback');
  const isFirstDay = state.student.completedDays.length === 0;

  const handleContinue = () => {
    navigate('/day/12');
  };

  return (
    <section className="bg-surface-container-high rounded-[24px] border border-outline-variant p-lg relative shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
      {isComebackTask && (
        <div className="absolute top-lg right-lg">
          <span className="bg-tertiary-container/10 border border-tertiary-container/30 text-tertiary-container font-label-sm text-label-sm px-sm py-xs rounded-full flex items-center gap-xs">
            <span
              className="material-symbols-outlined text-[14px]"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              autorenew
            </span>
            Comeback task
          </span>
        </div>
      )}

      <div className="font-label-sm text-label-sm text-primary mb-sm font-mono opacity-80">
        // Daily Challenge
      </div>
      <h3 className="font-headline-lg text-headline-lg text-on-background">
        Day {dayNumber}
      </h3>
      <p className="font-body-md text-body-md text-on-surface-variant mt-xs pr-12">
        {description}
      </p>

      <button
        type="button"
        onClick={handleContinue}
        className="w-full mt-lg bg-transparent border border-primary text-primary rounded-lg py-md px-lg font-label-md text-label-md font-bold flex items-center justify-center gap-sm transition-colors hover:bg-primary/10 active:scale-95 cursor-pointer touch-target"
      >
        {isFirstDay ? 'Start Your First Build →' : `Continue Day ${dayNumber}`}
      </button>
    </section>
  );
};

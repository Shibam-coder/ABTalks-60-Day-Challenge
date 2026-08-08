import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context';

export const ComebackCard: React.FC = () => {
  const navigate = useNavigate();
  const { dispatch } = useAppContext();

  const handleStartComeback = () => {
    dispatch({ type: 'START_COMEBACK' });
    navigate('/day/12');
  };

  return (
    <section className="bg-surface-container-high rounded-[24px] border border-outline-variant overflow-hidden relative shadow-lg">
      {/* Amber highlight strip */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tertiary-container/20 via-tertiary-container to-tertiary-container/20" />

      <div className="p-lg flex flex-col gap-md">
        {/* Title row */}
        <div className="flex items-start gap-sm">
          <span
            className="material-symbols-outlined text-tertiary-container text-[28px] mt-1 shrink-0 animate-campfire"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            warning
          </span>
          <div>
            <h3 className="font-headline-md text-headline-md text-on-background">
              You missed yesterday.
            </h3>
            <p className="font-body-md text-body-md text-tertiary-fixed mt-xs">
              Your journey is not over.
            </p>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-background rounded-lg p-md border border-outline-variant flex flex-col gap-sm mt-sm">
          <div className="flex items-center gap-sm">
            <span
              className="material-symbols-outlined text-primary text-[20px]"
              style={{ fontVariationSettings: '"FILL" 0' }}
            >
              radio_button_unchecked
            </span>
            <span className="font-label-md text-label-md text-on-background opacity-90">
              Complete today’s task
            </span>
          </div>

          <div className="flex items-center gap-sm">
            <span
              className="material-symbols-outlined text-on-surface-variant text-[20px]"
              style={{ fontVariationSettings: '"FILL" 0' }}
            >
              radio_button_unchecked
            </span>
            <span className="font-label-md text-label-md text-on-background opacity-90">
              Submit GitHub proof
            </span>
          </div>

          <div className="flex items-center gap-sm">
            <span
              className="material-symbols-outlined text-on-surface-variant text-[20px]"
              style={{ fontVariationSettings: '"FILL" 0' }}
            >
              radio_button_unchecked
            </span>
            <span className="font-label-md text-label-md text-on-background opacity-90">
              Post comeback update
            </span>
          </div>

          <div className="flex items-center gap-sm pt-xs border-t border-outline-variant mt-xs">
            <span
              className="material-symbols-outlined text-secondary text-[16px]"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              verified
            </span>
            <span className="font-label-sm text-label-sm text-secondary">
              Progress is saved
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          type="button"
          onClick={handleStartComeback}
          className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-md px-lg font-label-md text-label-md font-bold flex items-center justify-center gap-sm transition-all hover:scale-[1.02] active:scale-95 mt-xs shadow-[0_0_12px_rgba(45,212,191,0.5)] rounded-full cursor-pointer touch-target"
        >
          Start Comeback Task
          <span
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: '"FILL" 1' }}
          >
            arrow_forward
          </span>
        </button>
      </div>
    </section>
  );
};

import React from 'react';

interface HowItWorksCardProps {
  stepNumber: string;
  stepName: string;
  icon: string;
  title: string;
  description: string;
}

export const HowItWorksCard: React.FC<HowItWorksCardProps> = ({
  stepNumber,
  stepName,
  icon,
  title,
  description,
}) => {
  return (
    <div className="snap-center shrink-0 w-[280px] card-level-1 p-md flex flex-col gap-sm">
      <div className="w-10 h-10 bg-primary-container/10 rounded-full flex items-center justify-center border border-primary-container/30">
        <span className="material-symbols-outlined text-primary">{icon}</span>
      </div>
      <div className="font-label-sm text-label-sm text-primary">
        {stepNumber}. {stepName}
      </div>
      <h3 className="font-headline-md text-headline-md text-on-background">{title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">{description}</p>
    </div>
  );
};

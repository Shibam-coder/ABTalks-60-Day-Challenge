import React from 'react';


interface PreviewCardProps {
  dayNumber?: number;
  totalDays?: number;
  focusTitle?: string;
  proofStatus?: string;
  proofDetail?: string;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({
  dayNumber = 12,
  totalDays = 60,
  focusTitle = 'Build a REST API',
  proofStatus = 'Proof pending',
  proofDetail = 'Awaiting GitHub Webhook...',
}) => {
  return (
    <div className="card-level-1 p-lg ml-6 relative transform -rotate-1 shadow-[0_12px_24px_rgba(0,0,0,0.4)]">
      {/* Decorative Pin */}
      <div className="absolute -top-3 -left-3 w-6 h-6 bg-[#1A1A1A] rounded-full border border-[#3A3A3A] flex items-center justify-center">
        <div className="w-2 h-2 bg-primary rounded-full momentum-glow" />
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-md border-b border-[#3A3A3A] pb-sm">
        <h3 className="font-label-md text-label-md text-primary">// Preview</h3>
        <span className="bg-[#333333] px-2 py-1 rounded-[4px] font-label-sm text-label-sm">
          Day {dayNumber} / {totalDays}
        </span>
      </div>

      {/* Focus Title */}
      <div className="mb-lg">
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">Today's Focus</p>
        <p className="font-headline-md text-headline-md text-on-background">{focusTitle}</p>
      </div>

      {/* Proof Pending Box */}
      <div className="flex items-center gap-sm bg-[#1A1A1A] p-sm rounded-lg border border-[#3A3A3A]">
        <div className="w-8 h-8 rounded-full border border-dashed border-outline flex items-center justify-center animate-pulse">
          <span className="material-symbols-outlined text-outline text-sm">pending</span>
        </div>
        <div>
          <p className="font-label-sm text-label-sm text-on-background">{proofStatus}</p>
          <p className="text-[10px] font-label-sm text-outline-variant">{proofDetail}</p>
        </div>
      </div>
    </div>
  );
};

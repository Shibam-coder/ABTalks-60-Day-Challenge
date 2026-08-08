import React from 'react';

interface TopAppBarProps {
  title?: string;
  avatarText?: string;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  title = 'ABTalks Momentum',
}) => {
  return (
    <header className="bg-background border-b border-outline-variant flex justify-between items-center w-full px-margin-mobile h-16 sticky top-0 z-40">
      <div className="flex items-center gap-sm">
        <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant flex items-center justify-center">
          <span className="material-symbols-outlined text-on-surface-variant text-sm">person</span>
        </div>
        <h1 className="text-headline-md font-headline-md font-bold text-primary tracking-tight">
          {title}
        </h1>
      </div>
      <button
        type="button"
        aria-label="Notifications"
        className="hover:bg-surface-variant/50 transition-colors p-2 rounded-full scale-95 active:transition-transform text-primary cursor-pointer touch-target"
      >
        <span className="material-symbols-outlined">notifications</span>
      </button>
    </header>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context';

interface ProofOfWorkGridProps {
  currentStreak?: number;
  completedProjects?: number;
  githubCommits?: number;
  linkedInPosts?: number;
}

export const ProofOfWorkGrid: React.FC<ProofOfWorkGridProps> = (props) => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const currentStreak = props.currentStreak ?? state.student.currentStreak;
  const completedProjects = props.completedProjects ?? state.student.projects;
  const githubCommits = props.githubCommits ?? state.student.githubCommits;
  const linkedInPosts = props.linkedInPosts ?? state.student.linkedinPosts;

  const isEmpty = completedProjects === 0 && githubCommits === 0 && linkedInPosts === 0;

  if (isEmpty) {
    return (
      <div className="col-span-2 bg-surface-container rounded-[20px] p-lg border border-outline-variant flex flex-col items-center justify-center text-center gap-xs shadow-md">
        <span className="text-[28px] mb-xs">🚀</span>
        <h4 className="font-headline-md text-headline-md text-on-background">Your Proof of Work</h4>
        <p className="font-label-md text-label-md text-primary font-bold">Nothing here yet.</p>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[260px] opacity-80 mt-xs">
          Complete your first challenge and your work will appear here.
        </p>
        <button
          type="button"
          onClick={() => navigate('/day/12')}
          className="mt-sm bg-primary-container text-on-primary-container font-label-md text-label-md font-bold px-md py-sm rounded-full hover:bg-primary transition-all active:scale-95 cursor-pointer touch-target shadow-md"
        >
          Start Your First Build →
        </button>
      </div>
    );
  }

  return (
    <div className="col-span-2 grid grid-cols-2 gap-sm mt-xs">
      {/* Stat 1: Streak */}
      <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs">
        <span className="text-tertiary-container text-[24px]">🔥</span>
        <span className="font-headline-md text-headline-md text-on-background">{currentStreak} Days</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant text-center">60 DAYS</span>
      </div>

      {/* Stat 2: Projects */}
      <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs">
        <span className="text-[24px]">📦</span>
        <span className="font-headline-md text-headline-md text-on-background text-primary">{completedProjects}</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant text-center">Projects</span>
      </div>

      {/* Stat 3: GitHub Commits */}
      <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs">
        <svg
          className="w-6 h-6 text-on-background"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.041-1.416-4.041-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
        <span className="font-headline-md text-headline-md text-on-background text-primary">{githubCommits}</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant text-center">GitHub Commits</span>
      </div>

      {/* Stat 4: LinkedIn Posts */}
      <div className="bg-surface-container rounded-xl p-md border border-outline-variant flex flex-col items-center justify-center gap-xs">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-7HmqB8NB48b1a_HUvhvR0rQ2a_sukD3_JYbPFJfMTvKoxHPCjWShcUVk_aLWNOYu0WeLUvnhZYmvBNOtwHSNmckt3fC-fE82z8B9SM7yDgSugRZkwrP2sNrLUO82vvVSnVTr2E_9KsdCLVMr_O5qjay_eYaxqShuRkfjVwDgqgcTzV0dwWDrfMUYz1070wPUCRMUrHEA6TooXUjAEpVX7Kn7FgFcZaFQvuQUWPP9p8JEAKwsZEmgsQ"
          alt="LinkedIn Logo"
          className="w-6 h-6 object-contain mb-xs"
        />
        <span className="font-headline-md text-headline-md text-on-background text-primary">{linkedInPosts}</span>
        <span className="font-label-sm text-label-sm text-on-surface-variant text-center">LinkedIn Posts</span>
      </div>
    </div>
  );
};

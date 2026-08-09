import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context';

interface SubmissionSuccessProps {
  githubUrl?: string;
  linkedInUrl?: string;
}

export const SubmissionSuccess: React.FC<SubmissionSuccessProps> = (props) => {
  const navigate = useNavigate();
  const { state } = useAppContext();

  const githubUrl = props.githubUrl ?? state.proof.githubUrl;
  const linkedInUrl = props.linkedInUrl ?? state.proof.linkedinUrl;

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <section className="bg-[#2a2a2a] border border-[#3c4a46] rounded-[24px] p-6 flex flex-col items-center text-center gap-5 shadow-xl">
      <div className="w-16 h-16 rounded-full bg-[#45dfa4]/10 border-2 border-[#45dfa4] flex items-center justify-center text-[#45dfa4] animate-check-pop">
        <span className="material-symbols-outlined text-[36px]" style={{ fontVariationSettings: '"FILL" 1' }}>
          task_alt
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="text-[24px] leading-[32px] font-bold text-[#57f1db]">
          DAY {state.challenge.dayNumber} COMPLETE
        </h2>
        <p className="text-sm text-[#bacac5]">
          Your proof of work has been submitted.
        </p>
      </div>

      {/* Verification badges */}
      <div className="flex flex-col gap-2 w-full max-w-xs">
        <div className="bg-[#1c1b1b] border border-[#3c4a46] px-4 py-3 rounded-xl font-mono text-xs text-[#45dfa4] flex items-center justify-between">
          <span className="flex items-center gap-2 text-[#e5e2e1] truncate max-w-[200px]">
            <span className="material-symbols-outlined text-[16px] text-[#57f1db]">code</span>
            <span className="truncate">{githubUrl || `https://github.com/builder/abtalks-day${state.challenge.dayNumber}`}</span>
          </span>
          <span className="flex items-center gap-1 font-bold shrink-0">
            GitHub Proof <span className="text-[#45dfa4]">✓</span>
          </span>
        </div>

        <div className="bg-[#1c1b1b] border border-[#3c4a46] px-4 py-3 rounded-xl font-mono text-xs text-[#45dfa4] flex items-center justify-between">
          <span className="flex items-center gap-2 text-[#e5e2e1] truncate max-w-[200px]">
            <span className="material-symbols-outlined text-[16px] text-[#57f1db]">link</span>
            <span className="truncate">{linkedInUrl || `https://linkedin.com/posts/builder-day${state.challenge.dayNumber}`}</span>
          </span>
          <span className="flex items-center gap-1 font-bold shrink-0">
            LinkedIn Proof <span className="text-[#45dfa4]">✓</span>
          </span>
        </div>
      </div>

      <p className="text-sm text-[#e5e2e1] font-medium">
        Your 60-day builder journey continues.
      </p>

      <button
        type="button"
        onClick={handleBackToDashboard}
        className="w-full bg-[#2dd4bf] text-[#003731] py-4 px-6 font-mono text-sm font-bold rounded-xl flex items-center justify-center gap-2 touch-target hover:bg-[#57f1db] transition-colors cursor-pointer active:scale-95 duration-150"
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
        Back to Dashboard
      </button>
    </section>
  );
};

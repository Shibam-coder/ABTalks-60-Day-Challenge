import React from 'react';
import { useAppContext } from '../../context';

interface ProofSubmissionFormProps {
  githubUrl?: string;
  setGithubUrl?: (val: string) => void;
  linkedInUrl?: string;
  setLinkedInUrl?: (val: string) => void;
  githubError?: string;
  linkedInError?: string;
}

export const ProofSubmissionForm: React.FC<ProofSubmissionFormProps> = ({
  githubUrl: propsGithubUrl,
  setGithubUrl: propsSetGithubUrl,
  linkedInUrl: propsLinkedInUrl,
  setLinkedInUrl: propsSetLinkedInUrl,
  githubError,
  linkedInError,
}) => {
  const { state, dispatch } = useAppContext();

  const githubUrl = propsGithubUrl ?? state.proof.githubUrl;
  const linkedInUrl = propsLinkedInUrl ?? state.proof.linkedinUrl;

  const handleGithubChange = (val: string) => {
    if (propsSetGithubUrl) {
      propsSetGithubUrl(val);
    }
    dispatch({ type: 'SET_GITHUB_PROOF', payload: { url: val } });
  };

  const handleLinkedInChange = (val: string) => {
    if (propsSetLinkedInUrl) {
      propsSetLinkedInUrl(val);
    }
    dispatch({ type: 'SET_LINKEDIN_PROOF', payload: { url: val } });
  };

  return (
    <section className="flex flex-col gap-md">
      <h3 className="text-headline-md font-headline-md text-on-background px-xs">
        Submit Proof
      </h3>

      {/* Inputs Container */}
      <div className="flex flex-col gap-sm">
        {/* Input 1: GitHub URL */}
        <div className="flex flex-col gap-xs">
          <div
            className={`bg-surface-container-low border ${
              githubError ? 'border-error' : 'border-outline-variant'
            } rounded-xl flex items-center px-4 py-1 transition-all duration-200 glow-focus`}
          >
            <span className="material-symbols-outlined text-on-surface-variant mr-3">
              code
            </span>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => handleGithubChange(e.target.value)}
              placeholder="https://github.com/username/repository"
              aria-label="GitHub Repository / Commit URL"
              className="w-full bg-transparent border-none text-body-md font-body-md text-on-background placeholder-on-surface-variant focus:ring-0 px-0 py-3 focus:outline-none"
            />
          </div>
          {githubError && (
            <span className="text-label-sm font-label-sm text-error px-xs flex items-center gap-xs">
              <span className="material-symbols-outlined text-[14px]">error</span>
              {githubError}
            </span>
          )}
        </div>

        {/* Input 2: LinkedIn URL */}
        <div className="flex flex-col gap-xs">
          <div
            className={`bg-surface-container-low border ${
              linkedInError ? 'border-error' : 'border-outline-variant'
            } rounded-xl flex items-center px-4 py-1 transition-all duration-200 glow-focus`}
          >
            <span className="material-symbols-outlined text-on-surface-variant mr-3">
              link
            </span>
            <input
              type="url"
              value={linkedInUrl}
              onChange={(e) => handleLinkedInChange(e.target.value)}
              placeholder="https://linkedin.com/posts/..."
              aria-label="LinkedIn Post URL"
              className="w-full bg-transparent border-none text-body-md font-body-md text-on-background placeholder-on-surface-variant focus:ring-0 px-0 py-3 focus:outline-none"
            />
          </div>
          {linkedInError && (
            <span className="text-label-sm font-label-sm text-error px-xs flex items-center gap-xs">
              <span className="material-symbols-outlined text-[14px]">error</span>
              {linkedInError}
            </span>
          )}
        </div>
      </div>

      {/* Proof Explainer Box */}
      <div className="bg-surface-container rounded-xl p-4 flex gap-4 items-start border border-surface-container-highest">
        <span className="material-symbols-outlined text-tertiary-fixed-dim text-[24px]">
          info
        </span>
        <p className="text-body-sm font-body-sm text-on-surface-variant leading-tight">
          <strong className="text-on-background block mb-1">How Proof Works</strong>
          Your GitHub link proves the technical work. Your LinkedIn post proves your public commitment. Together they turn today's coding session into visible proof.
        </p>
      </div>
    </section>
  );
};

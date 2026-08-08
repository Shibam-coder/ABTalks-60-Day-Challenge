import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { ProofSubmissionForm } from '../components/forms/ProofSubmissionForm';
import { AutoBragGenerator } from '../components/forms/AutoBragGenerator';
import { SubmissionSuccess } from '../components/forms/SubmissionSuccess';
import { useAppContext } from '../context';

export const ChallengeDayPage: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const { challenge, proof } = state;

  const [githubError, setGithubError] = useState('');
  const [linkedInError, setLinkedInError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isSubmitted = proof.proofSubmitted;

  const validateGithubUrl = (url: string): string => {
    const trimmed = url.trim();
    if (!trimmed) {
      return 'Please enter your GitHub repository or commit URL.';
    }
    const isGithub = trimmed.toLowerCase().includes('github.com');
    if (!isGithub) {
      return 'Please enter a valid GitHub URL (e.g., https://github.com/username/repository)';
    }
    return '';
  };

  const validateLinkedInUrl = (url: string): string => {
    const trimmed = url.trim();
    if (!trimmed) {
      return 'Please enter your LinkedIn post URL.';
    }
    const isLinkedIn = trimmed.toLowerCase().includes('linkedin.com');
    if (!isLinkedIn) {
      return 'Please enter a valid LinkedIn URL (e.g., https://linkedin.com/posts/...)';
    }
    return '';
  };

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    const ghErr = validateGithubUrl(proof.githubUrl);
    const liErr = validateLinkedInUrl(proof.linkedinUrl);

    setGithubError(ghErr);
    setLinkedInError(liErr);

    if (!ghErr && !liErr) {
      setIsSubmitting(true);
      setTimeout(() => {
        dispatch({ type: 'SUBMIT_PROOF' });
        setIsSubmitting(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 350);
    }
  };

  return (
    <MainLayout showTopBar={false} showBottomNav={false}>
      {/* Transactional Header */}
      <header className="flex items-center gap-sm px-margin-mobile py-md sticky top-0 z-20 backdrop-blur-md bg-background/80 border-b border-surface-container-highest">
        <Link
          to="/dashboard"
          aria-label="Back to Dashboard"
          className="w-12 h-12 flex items-center justify-start text-on-surface-variant hover:text-primary transition-colors cursor-pointer touch-target"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </Link>
        <div className="flex flex-col">
          <h1 className="text-headline-md font-headline-md text-on-background mb-1">
            Day {challenge.dayNumber}
          </h1>
          <span className="text-label-sm font-label-sm text-tertiary flex items-center gap-1">
            <span
              className="material-symbols-outlined text-[14px]"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              local_fire_department
            </span>
            Comeback Task <span className="mx-1">•</span>
            <span className="material-symbols-outlined text-[14px]">schedule</span> ~{challenge.estimatedTime} <span className="mx-1">•</span>
            <div className="flex items-center gap-1 px-xs py-0.5 rounded bg-tertiary/10 text-tertiary">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> {challenge.difficulty}
            </div>
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-margin-mobile py-lg flex flex-col gap-lg max-w-[390px] mx-auto w-full pb-32 animate-page-enter">
        {isSubmitted ? (
          <SubmissionSuccess
            githubUrl={proof.githubUrl}
            linkedInUrl={proof.linkedinUrl}
          />
        ) : (
          <>
            {/* Task Card Section */}
            <section className="bg-surface-container-high border border-outline-variant rounded-card p-margin-mobile relative overflow-hidden hover-card-glow">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-sm">
                <span className="text-label-sm font-label-sm text-on-surface-variant">// Daily Challenge</span>
              </div>
              
              <h2 className="text-headline-lg font-headline-lg text-on-background mb-sm">
                {challenge.title}
              </h2>
              
              <p className="text-body-sm font-body-sm text-on-surface-variant mb-md leading-relaxed">
                {challenge.description}
              </p>

              {/* What to Build Checklist */}
              <div className="bg-surface border border-surface-container-highest rounded-xl p-4 mt-sm">
                <h3 className="text-label-md font-label-md text-on-background mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    list_alt
                  </span>
                  What to Build
                </h3>

                <ul className="flex flex-col gap-3">
                  {challenge.checklist.map((task: { id: string; text: string }) => (
                    <li key={task.id} className="flex items-start gap-3 group cursor-pointer">
                      <div className="w-5 h-5 rounded-full border-2 border-outline-variant flex items-center justify-center mt-0.5 group-hover:border-primary transition-all duration-200 bg-transparent shrink-0">
                        <span className="material-symbols-outlined text-primary text-[14px] opacity-0 group-hover:opacity-100 transition-opacity">
                          check
                        </span>
                      </div>
                      <span className="text-body-sm font-body-sm text-on-surface-variant group-hover:text-on-background transition-colors flex-1">
                        {task.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Proof Submission Inputs Form */}
            <ProofSubmissionForm
              githubUrl={proof.githubUrl}
              setGithubUrl={(val) => {
                dispatch({ type: 'SET_GITHUB_PROOF', payload: { url: val } });
                if (val.trim()) {
                  const err = validateGithubUrl(val);
                  setGithubError(err);
                } else {
                  setGithubError('');
                }
              }}
              linkedInUrl={proof.linkedinUrl}
              setLinkedInUrl={(val) => {
                dispatch({ type: 'SET_LINKEDIN_PROOF', payload: { url: val } });
                if (val.trim()) {
                  const err = validateLinkedInUrl(val);
                  setLinkedInError(err);
                } else {
                  setLinkedInError('');
                }
              }}
              githubError={githubError}
              linkedInError={linkedInError}
            />

            {/* Auto-Brag Generator Section */}
            <AutoBragGenerator />
          </>
        )}
      </main>

      {/* Sticky Bottom Submit Button Footer */}
      {!isSubmitted && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] px-margin-mobile pb-[32px] pt-md bg-gradient-to-t from-background via-background to-transparent z-50">
          <p className="text-center text-label-sm font-label-sm text-on-background mb-4 flex items-center justify-center gap-1">
            <span className="material-symbols-outlined text-[14px]">
              auto_awesome
            </span>
            You are one proof away from restarting your momentum.
          </p>
          
          <button
            type="button"
            onClick={handleSubmitProof}
            disabled={isSubmitting}
            className="w-full bg-primary-container text-on-primary-container h-14 rounded-xl flex items-center justify-center gap-2 glow-active hover:bg-primary transition-all transform active:scale-95 cursor-pointer touch-target disabled:opacity-75"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2 text-label-md font-label-md font-bold uppercase tracking-wide">
                <span className="material-symbols-outlined animate-spin">sync</span>
                Submitting Proof...
              </span>
            ) : (
              <>
                <span className="text-label-md font-label-md font-bold uppercase tracking-wide">Submit Today's Proof →</span>
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: '"FILL" 1' }}
                >
                  send
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </MainLayout>
  );
};

export default ChallengeDayPage;

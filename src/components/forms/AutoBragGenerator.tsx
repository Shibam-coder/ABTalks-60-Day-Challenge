import React, { useState } from 'react';
import { useAppContext } from '../../context';

export const AutoBragGenerator: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [copied, setCopied] = useState(false);

  const draftText = state.proof.linkedinDraft;

  const handleRegenerate = () => {
    dispatch({ type: 'REGENERATE_LINKEDIN_DRAFT' });
    setCopied(false);
  };

  const handleChangeText = (text: string) => {
    dispatch({ type: 'UPDATE_LINKEDIN_DRAFT', payload: { draft: text } });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draftText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="bg-surface-container-high border border-outline-variant rounded-card p-margin-mobile">
      <div className="flex justify-between items-end mb-sm">
        <h3 className="text-label-md font-label-md text-primary-container flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
          Auto-Brag Generator
        </h3>
        <button
          type="button"
          onClick={handleRegenerate}
          className="text-label-sm font-label-sm text-primary hover:text-on-background flex items-center gap-xs transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[14px]">autorenew</span>
          Regenerate
        </button>
      </div>

      <div className="bg-surface-container-low border border-surface-container-highest rounded-xl p-3 mb-sm">
        <textarea
          value={draftText}
          onChange={(e) => handleChangeText(e.target.value)}
          aria-label="LinkedIn Draft Text"
          className="w-full bg-transparent border-none text-body-sm font-body-sm text-on-surface-variant focus:ring-0 resize-none h-32 p-0 focus:outline-none"
        />
      </div>

      <p className="text-label-sm font-label-sm text-on-surface-variant mb-3 italic">
        Edit the draft before posting if you want.
      </p>

      <button
        type="button"
        onClick={handleCopy}
        className="w-full py-3 rounded-lg border border-primary text-primary text-label-md font-label-md flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors cursor-pointer touch-target"
      >
        <span className="material-symbols-outlined text-[18px]">
          {copied ? 'check' : 'content_copy'}
        </span>
        {copied ? 'Copied to Clipboard!' : 'Copy Draft'}
      </button>
    </section>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { PreviewCard } from '../components/cards/PreviewCard';
import { HowItWorksCard } from '../components/cards/HowItWorksCard';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartStreak = () => {
    navigate('/dashboard');
  };

  const handleSeeHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const trustPills = [
    '60 Days',
    'Daily Builds',
    'GitHub Proof',
    'LinkedIn Visibility',
  ];

  const steps = [
    {
      stepNumber: '01',
      stepName: 'BUILD',
      icon: 'terminal',
      title: 'Write Code',
      description: 'Complete a focused daily coding task.',
    },
    {
      stepNumber: '02',
      stepName: 'COMMIT',
      icon: 'commit',
      title: 'Push to GitHub',
      description: 'Push your work to GitHub and create technical proof.',
    },
    {
      stepNumber: '03',
      stepName: 'POST',
      icon: 'campaign',
      title: 'Share in Public',
      description: 'Share your progress on LinkedIn and build public visibility.',
    },
  ];

  return (
    <MainLayout showTopBar={true} showBottomNav={false}>
      {/* Hero Section */}
      <section className="px-margin-mobile pt-xl pb-lg flex flex-col gap-md relative">
        <p className="text-label-sm font-label-sm text-outline-variant uppercase tracking-widest mb-sm">
          Build something every day for 60 days. Turn your GitHub commits and LinkedIn posts into visible proof of what you can actually build.
        </p>

        <h1 className="font-headline-xl text-headline-xl text-on-background">
          Code Every Day.<br />
          <span className="text-primary momentum-glow">Get Noticed.</span>
        </h1>

        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-sm">
          Build something every day for 60 days. Turn your GitHub commits and LinkedIn posts into visible proof of what you can actually build.
        </p>

        {/* Trust Pills */}
        <div className="flex flex-wrap gap-sm mt-sm">
          {trustPills.map((pill) => (
            <span
              key={pill}
              className="bg-[#333333] px-3 py-1 rounded-[4px] font-label-sm text-label-sm text-on-background border border-[#3A3A3A]"
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-md mt-md">
          <button
            type="button"
            onClick={handleStartStreak}
            className="w-full bg-primary-container text-[#1A1A1A] font-headline-md text-headline-md font-bold py-4 rounded-xl flex items-center justify-center gap-sm active:scale-[0.98] transition-transform bg-gradient-to-r from-primary-container to-secondary-container touch-target cursor-pointer"
          >
            Start Your Streak
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>

          <button
            type="button"
            onClick={handleSeeHowItWorks}
            className="w-full bg-transparent text-on-surface-variant font-label-md text-label-md py-3 rounded-xl hover:text-on-background transition-colors touch-target cursor-pointer"
          >
            See how it works
          </button>
        </div>
      </section>

      {/* Preview Card Section (Asymmetric layout) */}
      <section className="px-margin-mobile py-md w-full relative z-20">
        <div className="absolute left-8 top-[-20px] bottom-[-20px] w-px bg-gradient-to-b from-transparent via-[#3A3A3A] to-transparent z-[-1]" />
        
        <PreviewCard
          dayNumber={12}
          totalDays={60}
          focusTitle="Build a REST API"
          proofStatus="Proof pending"
          proofDetail="Awaiting GitHub Webhook..."
        />
      </section>

      {/* How It Works (Horizontal Scroll) */}
      <section id="how-it-works" className="py-lg flex flex-col gap-md scroll-mt-20">
        <div className="px-margin-mobile">
          <h2 className="font-headline-md text-headline-md text-on-background">
            How it works
          </h2>
        </div>

        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory px-margin-mobile pb-sm gap-md">
          {steps.map((step) => (
            <HowItWorksCard
              key={step.stepNumber}
              stepNumber={step.stepNumber}
              stepName={step.stepName}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
          <div className="shrink-0 w-4" />
        </div>
      </section>

      {/* Motivational Quote */}
      <section className="px-margin-mobile py-xl mt-lg border-t border-[#2A2A2A] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/5 rounded-full blur-3xl z-[-1]" />
        
        <blockquote className="text-center flex flex-col items-center gap-md">
          <span className="material-symbols-outlined text-outline-variant text-4xl">format_quote</span>
          <p className="font-headline-lg text-headline-lg text-on-background">
            "Your portfolio should show what you built — not just what you studied."
          </p>
          <div className="h-1 w-12 bg-primary rounded-full mt-sm" />
        </blockquote>
      </section>

      <div className="h-20 w-full" />
    </MainLayout>
  );
};

export default LandingPage;

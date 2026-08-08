import React, { useReducer, useEffect } from 'react';
import type { AppState, AppAction } from '../types';
import { initialAppState, DRAFT_VARIATIONS } from '../data/initialState';
import { AppContext } from './createAppContext';
import { fetchDashboardState, submitProofApi, resetDatabaseApi } from '../services/api';

function appReducer(state: AppState, action: AppAction | { type: 'HYDRATE_BACKEND_STATE'; payload: AppState }): AppState {
  switch (action.type) {
    case 'HYDRATE_BACKEND_STATE':
      return action.payload;

    case 'SET_STUDENT':
      return {
        ...state,
        student: { ...state.student, ...action.payload },
      };

    case 'COMPLETE_DAY': {
      const dayNum = action.payload.dayNumber;
      const alreadyCompleted = state.student.completedDays.includes(dayNum);
      const newCompleted = alreadyCompleted
        ? state.student.completedDays
        : [...state.student.completedDays, dayNum];

      const newInProgress = state.student.inProgressDays.filter((d) => d !== dayNum);

      const newAllChallenges = state.allChallenges.map((ch) =>
        ch.dayNumber === dayNum ? { ...ch, status: 'completed' as const } : ch
      );

      const newStreak = alreadyCompleted ? state.student.currentStreak : state.student.currentStreak + 1;
      const newProjects = alreadyCompleted ? state.student.projects : state.student.projects + 1;
      const newGithubCommits = alreadyCompleted ? state.student.githubCommits : state.student.githubCommits + 1;
      const newLinkedinPosts = alreadyCompleted ? state.student.linkedinPosts : state.student.linkedinPosts + 1;
      const newMaxStreak = Math.max(state.student.maxStreak, newStreak);

      const newMilestoneProgress = alreadyCompleted ? state.milestone.progress : state.milestone.progress + 1;
      const daysRemaining = state.milestone.target - newMilestoneProgress;
      const newNextReward =
        daysRemaining > 0
          ? `Next reward unlocks in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}`
          : 'Milestone unlocked!';

      return {
        ...state,
        student: {
          ...state.student,
          completedDays: newCompleted,
          inProgressDays: newInProgress,
          currentStreak: newStreak,
          maxStreak: newMaxStreak,
          projects: newProjects,
          githubCommits: newGithubCommits,
          linkedinPosts: newLinkedinPosts,
          missedYesterday: false,
        },
        challenge:
          state.challenge.dayNumber === dayNum
            ? { ...state.challenge, status: 'completed' }
            : state.challenge,
        milestone: {
          ...state.milestone,
          progress: newMilestoneProgress,
          nextReward: newNextReward,
        },
        allChallenges: newAllChallenges,
      };
    }

    case 'SET_GITHUB_PROOF': {
      const url = action.payload.url;
      return {
        ...state,
        proof: {
          ...state.proof,
          githubUrl: url,
          githubSubmitted: url.trim().length > 0,
        },
      };
    }

    case 'SET_LINKEDIN_PROOF': {
      const url = action.payload.url;
      return {
        ...state,
        proof: {
          ...state.proof,
          linkedinUrl: url,
          linkedinSubmitted: url.trim().length > 0,
        },
      };
    }

    case 'SUBMIT_PROOF': {
      const updatedState = appReducer(state, {
        type: 'COMPLETE_DAY',
        payload: { dayNumber: state.challenge.dayNumber },
      });

      return {
        ...updatedState,
        proof: {
          ...updatedState.proof,
          proofSubmitted: true,
          githubSubmitted: true,
          linkedinSubmitted: true,
        },
      };
    }

    case 'UPDATE_LINKEDIN_DRAFT':
      return {
        ...state,
        proof: {
          ...state.proof,
          linkedinDraft: action.payload.draft,
        },
      };

    case 'REGENERATE_LINKEDIN_DRAFT': {
      const nextIndex = (state.proof.draftVariationIndex + 1) % DRAFT_VARIATIONS.length;
      return {
        ...state,
        proof: {
          ...state.proof,
          draftVariationIndex: nextIndex,
          linkedinDraft: DRAFT_VARIATIONS[nextIndex],
        },
      };
    }

    case 'MISS_DAY':
      return {
        ...state,
        student: {
          ...state.student,
          missedYesterday: true,
        },
      };

    case 'START_COMEBACK':
      return {
        ...state,
        challenge: {
          ...state.challenge,
          type: 'comeback',
          status: 'in-progress',
        },
      };

    case 'RESET_APP':
      return initialAppState;

    default:
      return state;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialAppState);

  // Hydrate initial state directly from Express Backend API
  useEffect(() => {
    fetchDashboardState()
      .then((backendState) => {
        dispatch({ type: 'HYDRATE_BACKEND_STATE', payload: backendState });
      })
      .catch((err) => {
        console.warn('Could not fetch initial backend state (server may still be starting):', err);
      });
  }, []);

  // Async wrapper dispatch to send proof submissions directly to Express backend
  const asyncDispatch: React.Dispatch<AppAction> = (action) => {
    if (action.type === 'SUBMIT_PROOF') {
      dispatch(action); // Immediate optimistic UI update
      submitProofApi(state.challenge.dayNumber, {
        githubUrl: state.proof.githubUrl,
        linkedinUrl: state.proof.linkedinUrl,
        autoBragDraft: state.proof.linkedinDraft,
      })
        .then((updatedState) => {
          dispatch({ type: 'HYDRATE_BACKEND_STATE', payload: updatedState });
        })
        .catch((err) => {
          console.error('Backend proof submission error:', err);
        });
    } else if (action.type === 'RESET_APP') {
      resetDatabaseApi()
        .then(({ appState }) => {
          dispatch({ type: 'HYDRATE_BACKEND_STATE', payload: appState });
        })
        .catch(() => {
          dispatch(action);
        });
    } else {
      dispatch(action);
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch: asyncDispatch }}>
      {children}
    </AppContext.Provider>
  );
};

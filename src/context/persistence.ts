import type { AppState } from '../types';
import { initialAppState } from '../data/initialState';

export const STORAGE_KEY = 'abtalks-momentum-state-v1';

export function loadPersistedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialAppState;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return initialAppState;

    // Safe hydration merge to prevent missing property errors
    return {
      ...initialAppState,
      student: {
        ...initialAppState.student,
        ...(parsed.student && typeof parsed.student === 'object' ? parsed.student : {}),
      },
      challenge: {
        ...initialAppState.challenge,
        ...(parsed.challenge && typeof parsed.challenge === 'object' ? parsed.challenge : {}),
      },
      milestone: {
        ...initialAppState.milestone,
        ...(parsed.milestone && typeof parsed.milestone === 'object' ? parsed.milestone : {}),
      },
      proof: {
        ...initialAppState.proof,
        ...(parsed.proof && typeof parsed.proof === 'object' ? parsed.proof : {}),
      },
      allChallenges: Array.isArray(parsed.allChallenges)
        ? parsed.allChallenges
        : initialAppState.allChallenges,
    };
  } catch (err) {
    console.warn('Failed to parse persisted ABTalks state, falling back to initial state:', err);
    return initialAppState;
  }
}

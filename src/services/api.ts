import type { AppState } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

export async function fetchDashboardState(mode?: string): Promise<AppState> {
  const url = mode ? `${API_BASE_URL}/dashboard?mode=${encodeURIComponent(mode)}` : `${API_BASE_URL}/dashboard`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch dashboard state from backend: ${res.statusText}`);
  }
  return res.json();
}

export async function submitProofApi(
  dayNumber: number,
  payload: { githubUrl: string; linkedinUrl: string; autoBragDraft?: string }
): Promise<AppState> {
  const res = await fetch(`${API_BASE_URL}/challenges/${dayNumber}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `Failed to submit proof: ${res.statusText}`);
  }

  return res.json();
}

export async function resetDatabaseApi(): Promise<{ message: string; appState: AppState }> {
  const res = await fetch(`${API_BASE_URL}/dev/reset`, { method: 'POST' });
  if (!res.ok) {
    throw new Error(`Failed to reset database: ${res.statusText}`);
  }
  return res.json();
}

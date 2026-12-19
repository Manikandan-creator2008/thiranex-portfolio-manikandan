import type {
  ApiContactResponse,
  ApiProjectsResponse,
  ApiResumeStatusResponse,
  ContactPayload,
} from '../types/portfolio';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export function getApiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

export async function fetchProjects(): Promise<ApiProjectsResponse> {
  const response = await fetch(getApiUrl('/api/projects'), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Unable to load projects from the server.');
  }

  return (await response.json()) as ApiProjectsResponse;
}

export async function submitContactForm(payload: ContactPayload): Promise<ApiContactResponse> {
  const response = await fetch(getApiUrl('/api/contact'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: ApiContactResponse;
  try {
    data = (await response.json()) as ApiContactResponse;
  } catch {
    throw new Error('Unexpected response from the server. Please try again.');
  }

  if (!response.ok || !data.ok) {
    throw new Error(data.error || 'Could not send your message. Please try again.');
  }

  return data;
}

export async function checkResumeStatus(): Promise<boolean> {
  try {
    const response = await fetch(getApiUrl('/api/resume/status'), {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return false;
    const data = (await response.json()) as ApiResumeStatusResponse;
    return Boolean(data.ok && data.available);
  } catch {
    return false;
  }
}

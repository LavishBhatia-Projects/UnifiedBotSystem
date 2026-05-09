const DEFAULT_API_URL = 'http://localhost:5001';

export const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  return response.json();
}

export function fetchHealth() {
  return request('/health');
}

export function fetchMessages({ platform, limit = 100 } = {}) {
  const params = new URLSearchParams();
  if (platform) {
    params.set('platform', platform);
  }
  params.set('limit', String(limit));

  return request(`/api/messages?${params.toString()}`);
}

export function fetchUsers() {
  return request('/api/users');
}

export function fetchSchedules() {
  return request('/api/schedules');
}

export function fetchDailyContext() {
  return request('/api/daily-context');
}

export function updateDailyContext(payload) {
  return request('/api/daily-context', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

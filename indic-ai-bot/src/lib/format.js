export function capitalize(value = '') {
  if (!value) {
    return '';
  }

  return String(value).charAt(0).toUpperCase() + String(value).slice(1);
}

export function formatRelativeTime(timestamp) {
  if (!timestamp) {
    return 'just now';
  }

  const parsed = typeof timestamp === 'string' ? new Date(timestamp.replace(' ', 'T')) : new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return String(timestamp);
  }

  const deltaSeconds = Math.round((parsed.getTime() - Date.now()) / 1000);
  const absoluteSeconds = Math.abs(deltaSeconds);

  if (absoluteSeconds < 60) {
    return deltaSeconds <= 0 ? `${absoluteSeconds}s ago` : `in ${absoluteSeconds}s`;
  }

  const minutes = Math.round(absoluteSeconds / 60);
  if (minutes < 60) {
    return deltaSeconds <= 0 ? `${minutes}m ago` : `in ${minutes}m`;
  }

  const hours = Math.round(absoluteSeconds / 3600);
  if (hours < 24) {
    return deltaSeconds <= 0 ? `${hours}h ago` : `in ${hours}h`;
  }

  const days = Math.round(absoluteSeconds / 86400);
  return deltaSeconds <= 0 ? `${days}d ago` : `in ${days}d`;
}

export function formatTimestamp(timestamp) {
  if (!timestamp) {
    return '—';
  }

  const parsed = typeof timestamp === 'string' ? new Date(timestamp.replace(' ', 'T')) : new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return String(timestamp);
  }

  return parsed.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

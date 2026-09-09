const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;
const HOUR_MS = 60 * MINUTE_MS;
const DAY_MS = 24 * HOUR_MS;

export function formatRelativeTime(from: Date, now: Date = new Date()): string {
  const deltaMs = now.getTime() - from.getTime();

  if (deltaMs < MINUTE_MS) {
    return "just now";
  }

  if (deltaMs < HOUR_MS) {
    const minutes = Math.floor(deltaMs / MINUTE_MS);
    return `${minutes}m ago`;
  }

  if (deltaMs < DAY_MS) {
    const hours = Math.floor(deltaMs / HOUR_MS);
    return `${hours}h ago`;
  }

  const days = Math.floor(deltaMs / DAY_MS);
  return `${days}d ago`;
}

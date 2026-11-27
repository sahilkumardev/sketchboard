export function formatElapsedRelativeTime(isoTimestamp: string): string {
  const parsedTimestampMs = Date.parse(isoTimestamp);
  if (Number.isNaN(parsedTimestampMs)) {
    return "Recently";
  }

  const elapsedSeconds = Math.max(
    0,
    Math.floor((Date.now() - parsedTimestampMs) / 1000),
  );
  if (elapsedSeconds < 60) {
    return "Just now";
  }

  const elapsedMinutes = Math.floor(elapsedSeconds / 60);
  if (elapsedMinutes < 60) {
    return `${elapsedMinutes}m ago`;
  }

  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) {
    return `${elapsedHours}h ago`;
  }

  const elapsedDays = Math.floor(elapsedHours / 24);
  return elapsedDays === 1 ? "Yesterday" : `${elapsedDays}d ago`;
}

export function RelativeTime({ isoDate }: { isoDate: string }) {
  return (
    <time dateTime={isoDate} suppressHydrationWarning>
      {formatElapsedRelativeTime(isoDate)}
    </time>
  );
}

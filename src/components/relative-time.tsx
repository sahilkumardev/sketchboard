export function formatRelativeTime(isoDate: string): string {
  const differentSeconds = Math.max(
    0,
    Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000),
  );
  if (differentSeconds < 60) return "Just now";

  const differentMinutes = Math.floor(differentSeconds / 60);
  if (differentMinutes < 60) return `${differentMinutes}m ago`;

  const differentHours = Math.floor(differentMinutes / 60);
  if (differentHours < 24) return `${differentHours}h ago`;

  const differentDays = Math.floor(differentHours / 24);
  return differentDays === 1 ? "Yesterday" : `${differentDays}d ago`;
}

export function RelativeTime({ isoDate }: { isoDate: string }) {
  return (
    <time dateTime={isoDate} suppressHydrationWarning>
      {formatRelativeTime(isoDate)}
    </time>
  );
}

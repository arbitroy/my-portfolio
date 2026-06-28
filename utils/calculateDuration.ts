export function calculateDuration(
  startDate: string,
  showMonths: boolean
): string {
  const start = new Date(startDate);
  const now = new Date();
  const diff = now.getTime() - start.getTime();
  const diffDate = new Date(diff);
  const years = diffDate.getUTCFullYear() - 1970;
  const months = diffDate.getUTCMonth();

  if (years === 1 && months === 0) return '1 year';
  if (!showMonths) return `${years} years`;
  return `${years} yr ${months} mos`;
}

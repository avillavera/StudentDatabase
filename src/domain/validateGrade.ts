export function validateGrade(percent: number): number {
  if (!Number.isFinite(percent)) {
    throw new Error('Grade must be a finite number');
  }
  if (percent < 0 || percent > 100) {
    throw new Error('Grade must be between 0 and 100');
  }
  return percent;
}
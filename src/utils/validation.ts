export function validateSleepHours(input: string): number | null {
  const hours = parseFloat(input);
  if (isNaN(hours) || hours < 0 || hours > 24) return null;
  return Math.round(hours * 10) / 10; // 小数点1桁に丸め
}

export function validateConditionScore(score: number): boolean {
  return Number.isInteger(score) && score >= 1 && score <= 5;
}

export function parseChildrenAges(input: string): number[] {
  return input
    .split(/[,、\s]+/)
    .map(Number)
    .filter((n) => !isNaN(n) && n >= 0 && n <= 18);
}

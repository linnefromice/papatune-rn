const DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'] as const;

export function todayString(): string {
  return formatDateString(new Date());
}

export function formatDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateDisplay(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return `${m}月${d}日（${DAY_NAMES[date.getDay()]}）`;
}

export function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 10) return 'おはようございます！';
  if (h < 17) return 'お疲れさまです！';
  return 'おつかれさまです！';
}

export function getRecentDates(days: number): string[] {
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dates.push(formatDateString(d));
  }
  return dates;
}

export function formatTime(timestamp: number): string {
  const d = new Date(timestamp);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}

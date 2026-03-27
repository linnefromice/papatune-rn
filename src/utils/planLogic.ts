import { ChaosEvent, PlanMode, UserProfile, ScheduleTask } from '../types';
import { DEFAULT_TASKS } from '../constants/schedule';

const HEAVY_EVENT_TYPES = ['night_cry', 'bedtime_delay', 'sleep_under_5h'] as const;

export function suggestPlanMode(
  events: ChaosEvent[],
  sleepHours?: number,
): PlanMode {
  const hasSick = events.some((e) => e.type === 'child_sick');
  if (hasSick) return 'C';

  const heavyCount = events.filter((e) =>
    (HEAVY_EVENT_TYPES as readonly string[]).includes(e.type),
  ).length;

  if (heavyCount >= 2 || (sleepHours !== undefined && sleepHours < 5)) {
    return 'B';
  }

  return 'A';
}

export function getCoachMessage(planMode: PlanMode): string | null {
  switch (planMode) {
    case 'B':
      return 'お疲れ様です。今日は無理せず、リカバリーを優先しましょう。筋トレの代わりに軽いストレッチに切り替えています。';
    case 'C':
      return '今日はサバイバルデーです。生き延びることと最低限の仕事にフォーカス。運動タスクはすべてスキップ。炭水化物を多めに摂ってください。';
    default:
      return null;
  }
}

export function getTasksForPlan(
  planMode: PlanMode,
  profile?: UserProfile | null,
): ScheduleTask[] {
  let tasks = DEFAULT_TASKS.filter((t) => t.planModes.includes(planMode));

  if (profile) {
    // 担当していない家事タスクはフィルタ
    tasks = tasks.filter((t) => {
      if (t.category !== 'childcare' && t.category !== 'chores') return true;
      // bath_time -> bath, bedtime -> bedtime のマッピング
      const choreMap: Record<string, string> = {
        bath_time: 'bath',
        bedtime: 'bedtime',
      };
      const choreKey = choreMap[t.id];
      if (!choreKey) return true;
      return profile.choresDuties.includes(choreKey);
    });
  }

  return tasks;
}

export function calculateChaosLevel(
  childrenAges: number[],
): { level: 'high' | 'medium' | 'low'; description: string } {
  const hasToddler = childrenAges.some((age) => age <= 3);
  const hasPreschooler = childrenAges.some((age) => age > 3 && age <= 6);
  const count = childrenAges.length;

  if (hasToddler || count >= 3) {
    return { level: 'high', description: '睡眠阻害リスク高・肉体的疲労高' };
  }
  if (hasPreschooler || count >= 2) {
    return { level: 'medium', description: '突発対応リスク中・体力消耗中' };
  }
  return { level: 'low', description: '比較的安定・精神的サポート重視' };
}

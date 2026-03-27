export type PlanMode = 'A' | 'B' | 'C';

export interface UserProfile {
  name: string;
  childrenAges: number[];
  workStyle: 'remote' | 'office' | 'hybrid';
  sportDay: string;          // e.g. 'sunday'
  choresDuties: string[];    // e.g. ['bath', 'bedtime', 'cooking']
  onboardingCompleted: boolean;
}

export interface ChaosEvent {
  id: string;
  type: ChaosEventType;
  timestamp: number;
  note?: string;
}

export type ChaosEventType =
  | 'night_cry'         // 夜泣き
  | 'bedtime_delay'     // 寝かしつけ遅延
  | 'child_sick'        // 子供の体調不良
  | 'tantrum'           // 癇癪
  | 'work_overtime'     // 仕事が長引いた
  | 'sleep_under_5h';   // 睡眠5時間未満

export interface DailyLog {
  date: string;              // YYYY-MM-DD
  planMode: PlanMode;
  chaosEvents: ChaosEvent[];
  sleepHours?: number;
  conditionScore?: number;   // 1-5
  completedTasks: string[];
  note?: string;
}

export interface ScheduleTask {
  id: string;
  title: string;
  time?: string;             // HH:MM
  duration?: number;         // minutes
  category: TaskCategory;
  planModes: PlanMode[];     // どのプランで有効か
  icon: string;
}

export type TaskCategory =
  | 'exercise'
  | 'rest'
  | 'childcare'
  | 'work'
  | 'chores'
  | 'self_care';

export interface WeekSummary {
  weekStart: string;
  avgCondition: number;
  chaosCount: number;
  recoveryDays: number;
  adaptabilityScore: number;
}

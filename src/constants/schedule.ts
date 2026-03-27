import { ScheduleTask, ChaosEventType } from '../types';

export const DEFAULT_TASKS: ScheduleTask[] = [
  {
    id: 'morning_stretch',
    title: '朝のストレッチ',
    time: '07:00',
    duration: 10,
    category: 'exercise',
    planModes: ['A', 'B'],
    icon: '🧘',
  },
  {
    id: 'work_start',
    title: '仕事開始',
    time: '09:00',
    duration: 180,
    category: 'work',
    planModes: ['A', 'B', 'C'],
    icon: '💻',
  },
  {
    id: 'power_nap',
    title: '昼食後の仮眠（15分）',
    time: '12:30',
    duration: 15,
    category: 'rest',
    planModes: ['A', 'B', 'C'],
    icon: '😴',
  },
  {
    id: 'afternoon_work',
    title: '午後の仕事',
    time: '13:00',
    duration: 240,
    category: 'work',
    planModes: ['A', 'B', 'C'],
    icon: '💻',
  },
  {
    id: 'evening_workout',
    title: '自重トレーニング（20分）',
    time: '18:00',
    duration: 20,
    category: 'exercise',
    planModes: ['A'],
    icon: '💪',
  },
  {
    id: 'evening_stretch',
    title: '疲労回復ストレッチ（3分）',
    time: '18:00',
    duration: 3,
    category: 'exercise',
    planModes: ['B'],
    icon: '🤸',
  },
  {
    id: 'bath_time',
    title: 'お風呂（子供と）',
    time: '19:00',
    duration: 30,
    category: 'childcare',
    planModes: ['A', 'B', 'C'],
    icon: '🛁',
  },
  {
    id: 'bedtime',
    title: '寝かしつけ',
    time: '20:30',
    duration: 30,
    category: 'childcare',
    planModes: ['A', 'B', 'C'],
    icon: '🌙',
  },
  {
    id: 'self_time',
    title: '自分の時間',
    time: '21:30',
    duration: 60,
    category: 'self_care',
    planModes: ['A'],
    icon: '📖',
  },
  {
    id: 'early_sleep',
    title: '早めに就寝',
    time: '21:00',
    duration: 0,
    category: 'rest',
    planModes: ['B', 'C'],
    icon: '🛌',
  },
];

export interface ChaosEventOption {
  type: ChaosEventType;
  label: string;
  icon: string;
  description: string;
}

export const CHAOS_EVENT_OPTIONS: ChaosEventOption[] = [
  { type: 'night_cry', label: '夜泣き', icon: '😢', description: '夜中に起こされた' },
  { type: 'bedtime_delay', label: '寝かしつけ遅延', icon: '⏰', description: '寝かしつけに時間がかかった' },
  { type: 'child_sick', label: '子供の体調不良', icon: '🤒', description: '子供が熱を出した・体調を崩した' },
  { type: 'tantrum', label: '癇癪', icon: '😤', description: '子供の癇癪対応があった' },
  { type: 'work_overtime', label: '仕事が長引いた', icon: '🏢', description: '予定より仕事が長引いた' },
  { type: 'sleep_under_5h', label: '睡眠不足', icon: '😵', description: '睡眠が5時間未満' },
];

export const PLAN_DESCRIPTIONS = {
  A: {
    title: '通常モード',
    subtitle: '今日は予定通りいけそうです！',
    color: '#4A90D9',
    icon: '☀️',
  },
  B: {
    title: '睡眠不足モード',
    subtitle: '無理せず、リカバリー優先で。',
    color: '#F5A623',
    icon: '🌤️',
  },
  C: {
    title: 'サバイバルモード',
    subtitle: '今日は生き延びることが最優先！',
    color: '#D0021B',
    icon: '🌧️',
  },
} as const;

export const CONDITION_LABELS = [
  { score: 1, label: 'ヘトヘト', icon: '😩', color: '#D0021B' },
  { score: 2, label: 'ちょっと辛い', icon: '😓', color: '#F5A623' },
  { score: 3, label: 'まあまあ', icon: '😐', color: '#F5C623' },
  { score: 4, label: '調子いい', icon: '😊', color: '#7ED321' },
  { score: 5, label: '絶好調！', icon: '🔥', color: '#4A90D9' },
];

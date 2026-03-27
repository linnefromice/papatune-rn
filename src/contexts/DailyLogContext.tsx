import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ChaosEvent, ChaosEventType, DailyLog, PlanMode } from '../types';
import { getDailyLog, saveDailyLog } from '../store/storage';
import { suggestPlanMode } from '../utils/planLogic';
import { validateConditionScore, validateSleepHours } from '../utils/validation';
import { todayString } from '../utils/dateUtils';

interface DailyLogState {
  log: DailyLog | null;
  loading: boolean;
  reload: () => Promise<void>;
  addChaosEvent: (type: ChaosEventType) => Promise<void>;
  toggleTask: (taskId: string) => Promise<void>;
  updateCondition: (score: number) => Promise<void>;
  updateSleep: (input: string) => Promise<boolean>;
  setPlanMode: (mode: PlanMode) => Promise<void>;
}

const DailyLogContext = createContext<DailyLogState | null>(null);

export function DailyLogProvider({ children }: { children: React.ReactNode }) {
  const [log, setLog] = useState<DailyLog | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const l = await getDailyLog(todayString());
    setLog(l);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(async (updated: DailyLog) => {
    await saveDailyLog(updated);
    setLog(updated);
  }, []);

  const addChaos = useCallback(async (type: ChaosEventType) => {
    if (!log) return;
    const event: ChaosEvent = {
      id: Date.now().toString(),
      type,
      timestamp: Date.now(),
    };
    const updated: DailyLog = {
      ...log,
      chaosEvents: [...log.chaosEvents, event],
    };
    updated.planMode = suggestPlanMode(updated.chaosEvents, updated.sleepHours);
    await save(updated);
  }, [log, save]);

  const toggleTask = useCallback(async (taskId: string) => {
    if (!log) return;
    const completedTasks = log.completedTasks.includes(taskId)
      ? log.completedTasks.filter((id) => id !== taskId)
      : [...log.completedTasks, taskId];
    await save({ ...log, completedTasks });
  }, [log, save]);

  const updateCond = useCallback(async (score: number) => {
    if (!log || !validateConditionScore(score)) return;
    await save({ ...log, conditionScore: score });
  }, [log, save]);

  const updateSleepHours = useCallback(async (input: string): Promise<boolean> => {
    if (!log) return false;
    const hours = validateSleepHours(input);
    if (hours === null) return false;
    const updated: DailyLog = { ...log, sleepHours: hours };
    updated.planMode = suggestPlanMode(updated.chaosEvents, hours);
    await save(updated);
    return true;
  }, [log, save]);

  const setPlan = useCallback(async (mode: PlanMode) => {
    if (!log) return;
    await save({ ...log, planMode: mode });
  }, [log, save]);

  return (
    <DailyLogContext.Provider
      value={{
        log,
        loading,
        reload: load,
        addChaosEvent: addChaos,
        toggleTask,
        updateCondition: updateCond,
        updateSleep: updateSleepHours,
        setPlanMode: setPlan,
      }}
    >
      {children}
    </DailyLogContext.Provider>
  );
}

export function useDailyLog(): DailyLogState {
  const ctx = useContext(DailyLogContext);
  if (!ctx) throw new Error('useDailyLog must be used within DailyLogProvider');
  return ctx;
}

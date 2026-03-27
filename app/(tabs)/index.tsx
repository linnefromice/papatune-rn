import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlanBadge } from '../../src/components/PlanBadge';
import { TaskCard } from '../../src/components/TaskCard';
import { ConditionPicker } from '../../src/components/ConditionPicker';
import { Colors, FontSize, Spacing, BorderRadius } from '../../src/constants/theme';
import { useDailyLog } from '../../src/contexts/DailyLogContext';
import { useProfile } from '../../src/contexts/ProfileContext';
import { getTasksForPlan, getCoachMessage } from '../../src/utils/planLogic';
import { formatDateDisplay, getGreeting } from '../../src/utils/dateUtils';
import { PlanMode } from '../../src/types';

export default function HomeScreen() {
  const { log, loading, reload, toggleTask, updateCondition, setPlanMode } = useDailyLog();
  const { profile } = useProfile();
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  };

  const cyclePlan = async () => {
    if (!log) return;
    const modes: PlanMode[] = ['A', 'B', 'C'];
    const next = modes[(modes.indexOf(log.planMode) + 1) % modes.length];
    await setPlanMode(next);
  };

  if (loading || !log) return null;

  const tasks = getTasksForPlan(log.planMode, profile);
  const coachMessage = getCoachMessage(log.planMode);
  const displayName = profile?.name ? `${profile.name}さん、` : '';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>{displayName}{getGreeting()}</Text>
          <Text style={styles.date}>{formatDateDisplay(log.date)}</Text>
        </View>

        <PlanBadge mode={log.planMode} onPress={cyclePlan} />

        {log.chaosEvents.length > 0 && (
          <View style={styles.chaosAlert}>
            <Text style={styles.chaosAlertIcon}>⚠️</Text>
            <Text style={styles.chaosAlertText}>
              今日は{log.chaosEvents.length}件のイレギュラーが発生中
            </Text>
          </View>
        )}

        <ConditionPicker value={log.conditionScore} onChange={updateCondition} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>今日のスケジュール</Text>
          <View style={styles.taskList}>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                completed={log.completedTasks.includes(task.id)}
                onToggle={toggleTask}
              />
            ))}
          </View>
        </View>

        {coachMessage && (
          <View style={[styles.coachCard, { borderColor: log.planMode === 'C' ? Colors.danger : Colors.warning }]}>
            <Text style={styles.coachIcon}>🧑‍💼</Text>
            <Text style={styles.coachText}>{coachMessage}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  header: {
    gap: Spacing.xs,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  date: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  chaosAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dangerLight,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  chaosAlertIcon: {
    fontSize: 18,
  },
  chaosAlertText: {
    fontSize: FontSize.sm,
    color: Colors.danger,
    fontWeight: '600',
  },
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  taskList: {
    gap: Spacing.sm,
  },
  coachCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    padding: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
  },
  coachIcon: {
    fontSize: 24,
  },
  coachText: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.text,
    lineHeight: 20,
  },
});

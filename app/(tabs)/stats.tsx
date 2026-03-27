import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '../../src/constants/theme';
import { getDailyLogs } from '../../src/store/storage';
import { DailyLog } from '../../src/types';
import { CONDITION_LABELS } from '../../src/constants/schedule';
import { getRecentDates } from '../../src/utils/dateUtils';

const DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'] as const;

export default function StatsScreen() {
  const [weekLogs, setWeekLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    const dates = getRecentDates(7);
    getDailyLogs(dates).then(setWeekLogs);
  }, []);

  const totalChaos = weekLogs.reduce((sum, l) => sum + l.chaosEvents.length, 0);
  const avgCondition = (() => {
    const scored = weekLogs.filter((l) => l.conditionScore !== undefined);
    if (scored.length === 0) return null;
    return scored.reduce((sum, l) => sum + (l.conditionScore ?? 0), 0) / scored.length;
  })();
  const survivalDays = weekLogs.filter((l) => l.planMode === 'C').length;
  const recoveryDays = weekLogs.filter((l) => l.planMode === 'B').length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.title}>ふりかえり</Text>
        <Text style={styles.subtitle}>この1週間のまとめ</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{totalChaos}</Text>
            <Text style={styles.statLabel}>カオスイベント</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>
              {avgCondition ? avgCondition.toFixed(1) : '-'}
            </Text>
            <Text style={styles.statLabel}>平均コンディション</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{recoveryDays}</Text>
            <Text style={styles.statLabel}>リカバリー日</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>週間コンディション</Text>
          <View style={styles.weekGrid}>
            {weekLogs.map((log, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (6 - i));
              const dayLabel = DAY_NAMES[d.getDay()];
              const condition = log.conditionScore
                ? CONDITION_LABELS.find((c) => c.score === log.conditionScore)
                : null;
              return (
                <View key={log.date} style={styles.dayColumn}>
                  <View
                    style={[
                      styles.dayDot,
                      { backgroundColor: condition?.color ?? Colors.borderLight },
                    ]}
                  >
                    {condition && <Text style={styles.dayDotIcon}>{condition.icon}</Text>}
                  </View>
                  <Text style={styles.dayLabel}>{dayLabel}</Text>
                  {log.chaosEvents.length > 0 && (
                    <Text style={styles.chaosCount}>⚡{log.chaosEvents.length}</Text>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {survivalDays > 0 && (
          <View style={styles.encourageCard}>
            <Text style={styles.encourageIcon}>💪</Text>
            <Text style={styles.encourageText}>
              今週はサバイバルデーが{survivalDays}日ありましたが、しっかり乗り越えました。
              父親としての適応力が光っています！
            </Text>
          </View>
        )}

        {totalChaos === 0 && (
          <View style={styles.encourageCard}>
            <Text style={styles.encourageIcon}>🌟</Text>
            <Text style={styles.encourageText}>
              まだデータがありません。「ログ入力」タブから今日の状態を記録してみましょう！
            </Text>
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
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: -Spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayColumn: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  dayDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayDotIcon: {
    fontSize: 16,
  },
  dayLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chaosCount: {
    fontSize: FontSize.xs,
    color: Colors.warning,
  },
  encourageCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: Colors.accentSoft,
  },
  encourageIcon: {
    fontSize: 28,
  },
  encourageText: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.text,
    lineHeight: 22,
  },
});

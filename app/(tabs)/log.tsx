import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChaosButton } from '../../src/components/ChaosButton';
import { PlanBadge } from '../../src/components/PlanBadge';
import { CHAOS_EVENT_OPTIONS } from '../../src/constants/schedule';
import { Colors, FontSize, Spacing, BorderRadius } from '../../src/constants/theme';
import { useDailyLog } from '../../src/contexts/DailyLogContext';
import { ChaosEventType } from '../../src/types';
import { formatTime } from '../../src/utils/dateUtils';

export default function LogScreen() {
  const { log, loading, addChaosEvent, updateSleep } = useDailyLog();
  const [sleepInput, setSleepInput] = useState('');
  const [sleepError, setSleepError] = useState(false);

  const handleSleepSubmit = async () => {
    setSleepError(false);
    const ok = await updateSleep(sleepInput);
    if (!ok) {
      setSleepError(true);
    }
  };

  const countEvents = (type: ChaosEventType): number => {
    return log?.chaosEvents.filter((e) => e.type === type).length ?? 0;
  };

  if (loading || !log) return null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>今日のログ</Text>
          <PlanBadge mode={log.planMode} compact />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💤 昨日の睡眠時間</Text>
          <View style={styles.sleepRow}>
            <TextInput
              style={[styles.sleepInput, sleepError && styles.sleepInputError]}
              value={sleepInput}
              onChangeText={(v) => { setSleepInput(v); setSleepError(false); }}
              keyboardType="decimal-pad"
              placeholder={log.sleepHours !== undefined ? `${log.sleepHours}` : '例: 6.5'}
              placeholderTextColor={Colors.textLight}
            />
            <Text style={styles.sleepUnit}>時間</Text>
            <Pressable onPress={handleSleepSubmit} style={styles.sleepButton}>
              <Text style={styles.sleepButtonText}>記録</Text>
            </Pressable>
          </View>
          {sleepError && (
            <Text style={styles.errorText}>0〜24の数値を入力してください</Text>
          )}
          {log.sleepHours !== undefined && log.sleepHours < 5 && (
            <Text style={styles.sleepWarning}>
              ⚠️ 睡眠が5時間未満です。プランが自動調整されました。
            </Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ カオスイベント（1タップ入力）</Text>
          <Text style={styles.sectionSubtitle}>発生したイベントをタップしてください</Text>
          <View style={styles.chaosGrid}>
            {CHAOS_EVENT_OPTIONS.map((option) => (
              <ChaosButton
                key={option.type}
                option={option}
                onPress={() => addChaosEvent(option.type)}
                count={countEvents(option.type)}
              />
            ))}
          </View>
        </View>

        {log.chaosEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📝 今日の記録</Text>
            <View style={styles.eventList}>
              {log.chaosEvents.map((event) => {
                const option = CHAOS_EVENT_OPTIONS.find((o) => o.type === event.type);
                return (
                  <View key={event.id} style={styles.eventItem}>
                    <Text style={styles.eventIcon}>{option?.icon}</Text>
                    <Text style={styles.eventLabel}>{option?.label}</Text>
                    <Text style={styles.eventTime}>{formatTime(event.timestamp)}</Text>
                  </View>
                );
              })}
            </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  section: {
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  sectionSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  sleepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sleepInput: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: FontSize.lg,
    color: Colors.text,
  },
  sleepInputError: {
    borderColor: Colors.danger,
  },
  sleepUnit: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  sleepButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  sleepButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: FontSize.md,
  },
  errorText: {
    fontSize: FontSize.sm,
    color: Colors.danger,
  },
  sleepWarning: {
    fontSize: FontSize.sm,
    color: Colors.warning,
    fontWeight: '500',
  },
  chaosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  eventList: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
    gap: Spacing.sm,
  },
  eventIcon: {
    fontSize: 18,
  },
  eventLabel: {
    flex: 1,
    fontSize: FontSize.md,
    color: Colors.text,
  },
  eventTime: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});

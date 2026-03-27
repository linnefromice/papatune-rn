import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { PlanMode } from '../types';
import { PLAN_DESCRIPTIONS } from '../constants/schedule';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';

interface Props {
  mode: PlanMode;
  onPress?: () => void;
  compact?: boolean;
}

export function PlanBadge({ mode, onPress, compact }: Props) {
  const plan = PLAN_DESCRIPTIONS[mode];

  if (compact) {
    return (
      <Pressable onPress={onPress} style={[styles.compactBadge, { backgroundColor: plan.color + '20' }]}>
        <Text style={styles.compactIcon}>{plan.icon}</Text>
        <Text style={[styles.compactText, { color: plan.color }]}>Plan {mode}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} style={[styles.container, { borderColor: plan.color }]}>
      <View style={[styles.iconContainer, { backgroundColor: plan.color + '15' }]}>
        <Text style={styles.icon}>{plan.icon}</Text>
      </View>
      <View style={styles.textContainer}>
        <View style={styles.titleRow}>
          <Text style={[styles.planLabel, { color: plan.color }]}>Plan {mode}</Text>
          <Text style={styles.title}>{plan.title}</Text>
        </View>
        <Text style={styles.subtitle}>{plan.subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  planLabel: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  compactBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  compactIcon: {
    fontSize: 14,
  },
  compactText: {
    fontSize: FontSize.xs,
    fontWeight: '700',
  },
});

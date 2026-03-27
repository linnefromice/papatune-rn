import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CONDITION_LABELS } from '../constants/schedule';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';

interface Props {
  value?: number;
  onChange: (score: number) => void;
}

export function ConditionPicker({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>今のコンディションは？</Text>
      <View style={styles.row}>
        {CONDITION_LABELS.map((item) => (
          <Pressable
            key={item.score}
            onPress={() => onChange(item.score)}
            style={[
              styles.button,
              value === item.score && { backgroundColor: item.color + '20', borderColor: item.color },
            ]}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={[styles.label, value === item.score && { color: item.color }]}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    gap: 2,
  },
  icon: {
    fontSize: 20,
  },
  label: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});

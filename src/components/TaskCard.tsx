import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ScheduleTask } from '../types';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';

interface Props {
  task: ScheduleTask;
  completed: boolean;
  onToggle: (taskId: string) => void;
}

export function TaskCard({ task, completed, onToggle }: Props) {
  return (
    <Pressable
      onPress={() => onToggle(task.id)}
      style={[styles.container, completed && styles.completed]}
    >
      <View style={[styles.checkbox, completed && styles.checkboxDone]}>
        {completed && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.icon}>{task.icon}</Text>
      <View style={styles.content}>
        <Text style={[styles.title, completed && styles.titleDone]}>{task.title}</Text>
        {task.time && (
          <Text style={styles.time}>
            {task.time}{task.duration ? ` (${task.duration}分)` : ''}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  completed: {
    opacity: 0.6,
    backgroundColor: Colors.surfaceSecondary,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxDone: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  icon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.text,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  time: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});

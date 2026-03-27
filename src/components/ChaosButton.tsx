import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ChaosEventOption } from '../constants/schedule';
import { BorderRadius, Colors, FontSize, Spacing } from '../constants/theme';

interface Props {
  option: ChaosEventOption;
  onPress: () => void;
  count?: number;
}

export function ChaosButton({ option, onPress, count }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Text style={styles.icon}>{option.icon}</Text>
      <Text style={styles.label}>{option.label}</Text>
      {count !== undefined && count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    gap: Spacing.xs,
    position: 'relative',
  },
  icon: {
    fontSize: 28,
  },
  label: {
    fontSize: FontSize.xs,
    color: Colors.text,
    fontWeight: '500',
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.danger,
    borderRadius: BorderRadius.full,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});

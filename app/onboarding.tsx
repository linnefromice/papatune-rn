import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, FontSize, Spacing, BorderRadius } from '../src/constants/theme';
import { useProfile } from '../src/contexts/ProfileContext';
import { UserProfile } from '../src/types';
import { parseChildrenAges } from '../src/utils/validation';
import { calculateChaosLevel } from '../src/utils/planLogic';

const WORK_STYLES = [
  { value: 'remote' as const, label: 'リモート', icon: '🏠' },
  { value: 'office' as const, label: 'オフィス', icon: '🏢' },
  { value: 'hybrid' as const, label: 'ハイブリッド', icon: '🔄' },
];

const SPORT_DAYS = [
  { value: 'monday', label: '月' },
  { value: 'tuesday', label: '火' },
  { value: 'wednesday', label: '水' },
  { value: 'thursday', label: '木' },
  { value: 'friday', label: '金' },
  { value: 'saturday', label: '土' },
  { value: 'sunday', label: '日' },
];

const CHORES = [
  { value: 'bath', label: 'お風呂', icon: '🛁' },
  { value: 'bedtime', label: '寝かしつけ', icon: '🌙' },
  { value: 'cooking', label: '料理', icon: '🍳' },
  { value: 'cleaning', label: '掃除', icon: '🧹' },
  { value: 'laundry', label: '洗濯', icon: '👕' },
  { value: 'pickup', label: '送迎', icon: '🚗' },
];

const TOTAL_STEPS = 4;

export default function OnboardingScreen() {
  const { saveProfile } = useProfile();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [childrenAgesText, setChildrenAgesText] = useState('');
  const [workStyle, setWorkStyle] = useState<UserProfile['workStyle']>('remote');
  const [sportDay, setSportDay] = useState('sunday');
  const [chores, setChores] = useState<string[]>([]);

  const toggleChore = (value: string) => {
    setChores((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
  };

  const canProceed = () => {
    if (step === 0) return name.trim().length > 0;
    if (step === 1) return parseChildrenAges(childrenAgesText).length > 0;
    return true;
  };

  const handleComplete = async () => {
    const profile: UserProfile = {
      name: name.trim(),
      childrenAges: parseChildrenAges(childrenAgesText),
      workStyle,
      sportDay,
      choresDuties: chores,
      onboardingCompleted: true,
    };

    await saveProfile(profile);
    router.replace('/(tabs)');
  };

  const ages = parseChildrenAges(childrenAgesText);
  const chaosLevel = ages.length > 0 ? calculateChaosLevel(ages) : null;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.appName}>PapaTune</Text>
          <Text style={styles.tagline}>父親のための柔軟なルーティン管理</Text>
        </View>

        <View style={styles.progressRow}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <View
              key={i}
              style={[styles.progressDot, i <= step && styles.progressDotActive]}
            />
          ))}
        </View>

        {step === 0 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepEmoji}>👋</Text>
            <Text style={styles.stepTitle}>はじめまして！</Text>
            <Text style={styles.stepDescription}>
              あなたの名前を教えてください
            </Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="ニックネーム"
              placeholderTextColor={Colors.textLight}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepEmoji}>👶</Text>
            <Text style={styles.stepTitle}>お子さんの年齢は？</Text>
            <Text style={styles.stepDescription}>
              カンマ区切りで入力（例: 3, 5）
            </Text>
            <TextInput
              style={styles.input}
              value={childrenAgesText}
              onChangeText={setChildrenAgesText}
              placeholder="3, 5"
              placeholderTextColor={Colors.textLight}
              keyboardType="numeric"
            />
            {chaosLevel && (
              <View style={[styles.chaosPreview, {
                backgroundColor: chaosLevel.level === 'high' ? Colors.dangerLight
                  : chaosLevel.level === 'medium' ? Colors.secondaryLight + '40'
                  : Colors.accentSoft + '40'
              }]}>
                <Text style={styles.chaosPreviewText}>
                  カオス度: {chaosLevel.level === 'high' ? '高' : chaosLevel.level === 'medium' ? '中' : '低'}
                  {' — '}{chaosLevel.description}
                </Text>
              </View>
            )}
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepEmoji}>💼</Text>
            <Text style={styles.stepTitle}>仕事のスタイルは？</Text>
            <View style={styles.optionGrid}>
              {WORK_STYLES.map((ws) => (
                <Pressable
                  key={ws.value}
                  onPress={() => setWorkStyle(ws.value)}
                  style={[styles.optionCard, workStyle === ws.value && styles.optionCardActive]}
                >
                  <Text style={styles.optionIcon}>{ws.icon}</Text>
                  <Text style={[styles.optionLabel, workStyle === ws.value && styles.optionLabelActive]}>
                    {ws.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.stepTitle, { marginTop: Spacing.lg }]}>
              スポーツの日は？
            </Text>
            <View style={styles.dayRow}>
              {SPORT_DAYS.map((d) => (
                <Pressable
                  key={d.value}
                  onPress={() => setSportDay(d.value)}
                  style={[styles.dayButton, sportDay === d.value && styles.dayButtonActive]}
                >
                  <Text style={[styles.dayText, sportDay === d.value && styles.dayTextActive]}>
                    {d.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.stepEmoji}>🏠</Text>
            <Text style={styles.stepTitle}>担当している家事は？</Text>
            <Text style={styles.stepDescription}>複数選択できます</Text>
            <View style={styles.optionGrid}>
              {CHORES.map((c) => (
                <Pressable
                  key={c.value}
                  onPress={() => toggleChore(c.value)}
                  style={[styles.optionCard, chores.includes(c.value) && styles.optionCardActive]}
                >
                  <Text style={styles.optionIcon}>{c.icon}</Text>
                  <Text style={[styles.optionLabel, chores.includes(c.value) && styles.optionLabelActive]}>
                    {c.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        <View style={styles.buttonRow}>
          {step > 0 && (
            <Pressable onPress={() => setStep(step - 1)} style={styles.backButton}>
              <Text style={styles.backButtonText}>戻る</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => {
              if (step < TOTAL_STEPS - 1) setStep(step + 1);
              else handleComplete();
            }}
            style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
            disabled={!canProceed()}
          >
            <Text style={styles.nextButtonText}>
              {step < TOTAL_STEPS - 1 ? '次へ' : 'はじめる！'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  header: {
    alignItems: 'center',
    gap: Spacing.xs,
    paddingTop: Spacing.xl,
  },
  appName: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.primary,
  },
  tagline: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  progressDotActive: {
    backgroundColor: Colors.primary,
    width: 24,
  },
  stepContainer: {
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  stepEmoji: {
    fontSize: 48,
    textAlign: 'center',
  },
  stepTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    fontSize: FontSize.lg,
    color: Colors.text,
    textAlign: 'center',
  },
  chaosPreview: {
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  chaosPreviewText: {
    fontSize: FontSize.sm,
    color: Colors.text,
    textAlign: 'center',
    fontWeight: '500',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  optionCard: {
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.md,
    minWidth: 100,
    gap: Spacing.xs,
  },
  optionCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  optionIcon: {
    fontSize: 28,
  },
  optionLabel: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: '500',
  },
  optionLabelActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
  dayRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xs,
  },
  dayButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  dayButtonActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  dayText: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: '500',
  },
  dayTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingTop: Spacing.md,
  },
  backButton: {
    flex: 1,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.md,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  nextButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    opacity: 0.4,
  },
  nextButtonText: {
    fontSize: FontSize.lg,
    color: '#fff',
    fontWeight: '700',
  },
});

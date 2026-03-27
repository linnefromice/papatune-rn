import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ProfileProvider, useProfile } from '../src/contexts/ProfileContext';
import { DailyLogProvider } from '../src/contexts/DailyLogContext';

function RootNavigator() {
  const { profile, loading } = useProfile();

  if (loading) return null;

  const onboarded = profile?.onboardingCompleted ?? false;

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        {!onboarded ? (
          <Stack.Screen name="onboarding" />
        ) : (
          <Stack.Screen name="(tabs)" />
        )}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ProfileProvider>
      <DailyLogProvider>
        <RootNavigator />
      </DailyLogProvider>
    </ProfileProvider>
  );
}

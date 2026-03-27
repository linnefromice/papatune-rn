import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { UserProfile } from '../types';
import { getProfile, saveProfile as persistProfile } from '../store/storage';

interface ProfileState {
  profile: UserProfile | null;
  loading: boolean;
  saveProfile: (profile: UserProfile) => Promise<void>;
}

const ProfileContext = createContext<ProfileState | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile().then((p) => {
      setProfile(p);
      setLoading(false);
    });
  }, []);

  const save = useCallback(async (p: UserProfile) => {
    await persistProfile(p);
    setProfile(p);
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, loading, saveProfile: save }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile(): ProfileState {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}

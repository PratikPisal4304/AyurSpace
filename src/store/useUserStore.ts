import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, DoshaResult } from '@/types';

interface UserState {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: UserProfile) => void;
  updateDoshaResult: (result: DoshaResult) => void;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      setUser: (user) => set({ user, error: null }),
      
      updateDoshaResult: (result) =>
        set((state) => ({
          user: state.user ? { ...state.user, doshaResult: result } : null,
        })),
      
      clearUser: () => set({ user: null, error: null }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      setError: (error) => set({ error }),
    }),
    {
      name: 'ayurspace-user-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Session, Role } from '@/types';

export type { Role };

type AuthState = {
  session: Session | null;
  setSession: (session: Session) => void;
  setRole: (role: Role) => void;
  signOut: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      setRole: (role) =>
        set((state) => ({
          session: state.session ? { ...state.session, role } : null
        })),
      signOut: () => set({ session: null })
    }),
    {
      name: 'harusi-yangu-auth',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);

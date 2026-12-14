import { create } from 'zustand';

const useAuthStore = create((set) => ({
  initialized: false,
  user: null,
  setInitialized: (initialized) => set({ initialized }),
  setUser: (user) => set({ user }),
}));

export default useAuthStore;

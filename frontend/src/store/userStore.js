import { create } from 'zustand';

export const useUserStore = create((set) => ({
  profile: {
    name: '',
    email: '',
    role: '',
    experience: '',
    location: ''
  },

  setProfile: (profile) => set({ profile })
}));
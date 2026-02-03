import { create } from 'zustand';
import { Coach } from '@/types/coach';
import { COACHES, getCoachById } from '@/constants/coaches';

interface CoachState {
  availableCoaches: Coach[];
  activeCoach: Coach | null;
  loadCoaches: () => Promise<void>;
  setActiveCoach: (coach: Coach) => void;
  getCoachById: (id: string) => Coach | undefined;
}

export const useCoachStore = create<CoachState>((set, get) => ({
  availableCoaches: [],
  activeCoach: null,

  loadCoaches: async () => {
    set({ availableCoaches: COACHES });
  },

  setActiveCoach: (coach: Coach) => {
    set({ activeCoach: coach });
  },

  getCoachById: (id: string) => {
    return getCoachById(id);
  },
}));

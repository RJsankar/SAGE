import { create } from 'zustand';
import { UserContext, UserContextState } from '@/types/user';
import { storageService } from '@/services/storageService';

export const useUserContextStore = create<UserContextState>((set, get) => ({
  goals: [],
  projects: [],
  deepWorkWindow: { start: '08:30', end: '10:30' },

  setGoals: (goals: string[]) => {
    set({ goals });
    get().saveContext();
  },

  setProjects: (projects: string[]) => {
    set({ projects });
    get().saveContext();
  },

  setDeepWorkWindow: (window: { start: string; end: string }) => {
    set({ deepWorkWindow: window });
    get().saveContext();
  },

  loadContext: async () => {
    try {
      const context = await storageService.loadUserContext();
      if (context) {
        set({
          goals: context.goals || [],
          projects: context.projects || [],
          deepWorkWindow: context.deepWorkWindow || { start: '08:30', end: '10:30' },
        });
      }
    } catch (error) {
      console.error('Failed to load user context:', error);
    }
  },

  saveContext: async () => {
    try {
      const { goals, projects, deepWorkWindow } = get();
      await storageService.saveUserContext({
        goals,
        projects,
        deepWorkWindow,
      });
    } catch (error) {
      console.error('Failed to save user context:', error);
    }
  },

  clearContext: () => {
    set({
      goals: [],
      projects: [],
      deepWorkWindow: { start: '08:30', end: '10:30' },
    });
    get().saveContext();
  },
}));

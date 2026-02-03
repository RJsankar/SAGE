import { create } from 'zustand';
import { WorkflowProgress } from '@/types/workflow';
import { storageService } from '@/services/storageService';

interface WorkflowState {
  activeWorkflow: string | null;
  workflowProgress: WorkflowProgress | null;
  completedWorkflows: Map<string, number>;
  startWorkflow: (workflowId: string, coachId: string) => void;
  nextStep: () => void;
  previousStep: () => void;
  completeWorkflow: () => void;
  saveWorkflowProgress: () => Promise<void>;
  loadWorkflowProgress: (workflowId: string) => Promise<void>;
  shouldDisableWorkflow: (workflowId: string) => boolean;
  updateStepData: (data: Partial<WorkflowProgress['stepData']>) => void;
}

function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust to Monday
  return new Date(d.setDate(diff));
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  activeWorkflow: null,
  workflowProgress: null,
  completedWorkflows: new Map(),

  startWorkflow: (workflowId: string, coachId: string) => {
    const progress: WorkflowProgress = {
      workflowId,
      coachId,
      currentStep: 1,
      stepData: {},
      startedAt: Date.now(),
      lastUpdatedAt: Date.now(),
      completed: false,
    };
    
    set({
      activeWorkflow: workflowId,
      workflowProgress: progress,
    });
    
    get().saveWorkflowProgress();
  },

  nextStep: () => {
    const { workflowProgress } = get();
    if (workflowProgress) {
      set({
        workflowProgress: {
          ...workflowProgress,
          currentStep: workflowProgress.currentStep + 1,
          lastUpdatedAt: Date.now(),
        },
      });
      get().saveWorkflowProgress();
    }
  },

  previousStep: () => {
    const { workflowProgress } = get();
    if (workflowProgress && workflowProgress.currentStep > 1) {
      set({
        workflowProgress: {
          ...workflowProgress,
          currentStep: workflowProgress.currentStep - 1,
          lastUpdatedAt: Date.now(),
        },
      });
      get().saveWorkflowProgress();
    }
  },

  updateStepData: (data: Partial<WorkflowProgress['stepData']>) => {
    const { workflowProgress } = get();
    if (workflowProgress) {
      set({
        workflowProgress: {
          ...workflowProgress,
          stepData: {
            ...workflowProgress.stepData,
            ...data,
          },
          lastUpdatedAt: Date.now(),
        },
      });
    }
  },

  completeWorkflow: () => {
    const { workflowProgress } = get();
    if (workflowProgress) {
      const completed = {
        ...workflowProgress,
        completed: true,
        completedAt: Date.now(),
        lastUpdatedAt: Date.now(),
      };
      
      set({
        workflowProgress: completed,
      });
      
      // Update completed workflows map
      const { completedWorkflows } = get();
      completedWorkflows.set(workflowProgress.workflowId, Date.now());
      set({ completedWorkflows });
      
      get().saveWorkflowProgress();
    }
  },

  saveWorkflowProgress: async () => {
    try {
      const { workflowProgress } = get();
      if (workflowProgress) {
        await storageService.saveWorkflowProgress(
          workflowProgress.workflowId,
          workflowProgress
        );
      }
    } catch (error) {
      console.error('Failed to save workflow progress:', error);
    }
  },

  loadWorkflowProgress: async (workflowId: string) => {
    try {
      const progress = await storageService.loadWorkflowProgress(workflowId);
      if (progress && !progress.completed) {
        set({
          activeWorkflow: workflowId,
          workflowProgress: progress,
        });
      }
    } catch (error) {
      console.error('Failed to load workflow progress:', error);
    }
  },

  shouldDisableWorkflow: (workflowId: string): boolean => {
    const { completedWorkflows, workflowProgress } = get();
    const completedAt = completedWorkflows.get(workflowId);
    
    if (!completedAt) return false;
    
    const lastCompleted = new Date(completedAt);
    const now = new Date();
    
    if (workflowId === 'daily-planning') {
      // Reset at midnight
      return lastCompleted.toDateString() === now.toDateString();
    }
    
    if (workflowId === 'weekly-review') {
      // Reset on Monday
      const lastWeekStart = getWeekStart(lastCompleted);
      const thisWeekStart = getWeekStart(now);
      return lastWeekStart.getTime() === thisWeekStart.getTime();
    }
    
    return false;
  },
}));

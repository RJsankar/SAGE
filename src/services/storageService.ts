import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '@/types/user';
import { WorkflowProgress } from '@/types/workflow';
import { ChatSession } from '@/types/chat';
import { NotificationPreferences } from '@/types/notification';

const STORAGE_KEYS = {
  USER_CONTEXT: '@sage:userContext',
  WORKFLOW_PROGRESS: (workflowId: string) => `@sage:workflow:${workflowId}`,
  CHAT_SESSIONS: '@sage:chat:sessions',
  SETTINGS: '@sage:settings',
  COMPLETED_WORKFLOWS: '@sage:completedWorkflows',
} as const;

export const storageService = {
  // User Context
  async saveUserContext(context: UserContext): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.USER_CONTEXT,
        JSON.stringify({
          ...context,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch (error) {
      console.error('Failed to save user context:', error);
      throw new Error('Failed to save user context');
    }
  },

  async loadUserContext(): Promise<UserContext | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_CONTEXT);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load user context:', error);
      return null;
    }
  },

  // Workflow Progress
  async saveWorkflowProgress(
    workflowId: string,
    progress: WorkflowProgress
  ): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.WORKFLOW_PROGRESS(workflowId),
        JSON.stringify({
          ...progress,
          lastUpdatedAt: Date.now(),
        })
      );
    } catch (error) {
      console.error('Failed to save workflow progress:', error);
      throw new Error('Failed to save workflow progress');
    }
  },

  async loadWorkflowProgress(
    workflowId: string
  ): Promise<WorkflowProgress | null> {
    try {
      const data = await AsyncStorage.getItem(
        STORAGE_KEYS.WORKFLOW_PROGRESS(workflowId)
      );
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load workflow progress:', error);
      return null;
    }
  },

  // Chat Sessions
  async saveChatSession(session: ChatSession): Promise<void> {
    try {
      const existing = await this.loadRecentSessions();
      const updated = [session, ...existing].slice(0, 3); // Keep last 3
      
      await AsyncStorage.setItem(
        STORAGE_KEYS.CHAT_SESSIONS,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.error('Failed to save chat session:', error);
      throw new Error('Failed to save chat session');
    }
  },

  async loadRecentSessions(limit: number = 3): Promise<ChatSession[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CHAT_SESSIONS);
      const sessions = data ? JSON.parse(data) : [];
      return sessions.slice(0, limit);
    } catch (error) {
      console.error('Failed to load chat sessions:', error);
      return [];
    }
  },

  // Settings
  async saveSettings(settings: {
    notifications: NotificationPreferences;
  }): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.SETTINGS,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error('Failed to save settings:', error);
      throw new Error('Failed to save settings');
    }
  },

  async loadSettings(): Promise<{
    notifications: NotificationPreferences;
  } | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  },

  // Completed Workflows
  async saveCompletedWorkflows(workflowIds: string[]): Promise<void> {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.COMPLETED_WORKFLOWS,
        JSON.stringify(workflowIds)
      );
    } catch (error) {
      console.error('Failed to save completed workflows:', error);
    }
  },

  async loadCompletedWorkflows(): Promise<string[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_WORKFLOWS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to load completed workflows:', error);
      return [];
    }
  },

  // Clear All Data
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.USER_CONTEXT,
        STORAGE_KEYS.CHAT_SESSIONS,
        STORAGE_KEYS.SETTINGS,
        STORAGE_KEYS.COMPLETED_WORKFLOWS,
      ]);
      
      // Clear all workflow progress keys
      const allKeys = await AsyncStorage.getAllKeys();
      const workflowKeys = allKeys.filter(key => key.startsWith('@sage:workflow:'));
      if (workflowKeys.length > 0) {
        await AsyncStorage.multiRemove(workflowKeys);
      }
    } catch (error) {
      console.error('Failed to clear all data:', error);
      throw new Error('Failed to clear all data');
    }
  },
};

import { create } from 'zustand';
import { ChatMessage, ChatSession } from '@/types/chat';
import { storageService } from '@/services/storageService';
import { extractFrameworkTags } from '@/utils/frameworkExtractor';
// Network checking - simplified for MVP

interface ChatState {
  currentSession: ChatSession | null;
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  isOnline: boolean;
  startSession: (coachId: string) => void;
  endSession: () => void;
  sendMessage: (message: string) => Promise<void>;
  clearChat: () => void;
  loadRecentSessions: () => Promise<void>;
  saveSession: () => Promise<void>;
  switchCoach: (coachId: string) => void;
  checkOnlineStatus: () => Promise<void>;
}

function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export const useChatStore = create<ChatState>((set, get) => ({
  currentSession: null,
  messages: [],
  isLoading: false,
  error: null,
  isOnline: true,

  checkOnlineStatus: async () => {
    // Simplified network check - default to online for MVP
    // Can be enhanced with expo-network or NetInfo later
    set({ isOnline: true });
  },

  startSession: (coachId: string) => {
    const session: ChatSession = {
      id: generateSessionId(),
      coachId,
      messages: [],
      createdAt: Date.now(),
      lastMessageAt: Date.now(),
    };
    
    set({
      currentSession: session,
      messages: [],
      error: null,
    });
  },

  endSession: () => {
    const { currentSession } = get();
    if (currentSession) {
      get().saveSession();
    }
    set({
      currentSession: null,
      messages: [],
    });
  },

  sendMessage: async (message: string) => {
    const { currentSession, isOnline } = get();
    
    if (!currentSession || !isOnline) {
      set({ error: 'Cannot send message offline or without active session' });
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      _id: generateMessageId(),
      text: message,
      createdAt: new Date(),
      user: {
        _id: 'user',
        name: 'You',
      },
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    // Stream response will be handled by the chat screen component
    // This store just manages state
  },

  clearChat: () => {
    set({
      messages: [],
      error: null,
    });
  },

  loadRecentSessions: async () => {
    try {
      const sessions = await storageService.loadRecentSessions(3);
      // Sessions are loaded but not set as current - they're for viewing history
      console.log('Loaded recent sessions:', sessions.length);
    } catch (error) {
      console.error('Failed to load recent sessions:', error);
    }
  },

  saveSession: async () => {
    try {
      const { currentSession, messages } = get();
      if (currentSession && messages.length > 0) {
        const sessionToSave: ChatSession = {
          ...currentSession,
          messages,
          lastMessageAt: Date.now(),
        };
        await storageService.saveChatSession(sessionToSave);
      }
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  },

  switchCoach: (coachId: string) => {
    // End current session
    get().endSession();
    // Start new session
    get().startSession(coachId);
  },
}));

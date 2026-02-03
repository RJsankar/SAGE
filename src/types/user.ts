export interface UserContext {
  goals: string[];
  projects: string[];
  deepWorkWindow: {
    start: string; // "HH:MM" format (24-hour)
    end: string;   // "HH:MM" format (24-hour)
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface UserContextState {
  goals: string[];
  projects: string[];
  deepWorkWindow: { start: string; end: string };
  setGoals: (goals: string[]) => void;
  setProjects: (projects: string[]) => void;
  setDeepWorkWindow: (window: { start: string; end: string }) => void;
  loadContext: () => Promise<void>;
  saveContext: () => Promise<void>;
  clearContext: () => void;
}

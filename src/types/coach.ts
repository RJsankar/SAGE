export interface FrameworkTag {
  framework: string;
  concept?: string;
  emoji: string;
}

export interface Coach {
  id: string;
  name: string;
  description: string;
  frameworks: string[];
  timeEstimate: string;
  workflowId?: string;
  icon?: string;
}

export interface CoachConfig {
  id: string;
  enabledFrameworks: string[];
  personalitySettings?: Record<string, any>;
}

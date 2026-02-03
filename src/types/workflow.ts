export interface WorkflowProgress {
  workflowId: string;
  coachId: string;
  currentStep: number;
  stepData: {
    // Daily Planning
    constraints?: string;
    oneThingGoal?: string;
    supportTasks?: string[];
    deepWorkBlock?: string;  // "HH:MM" format
    adminBlock?: string;      // "HH:MM" format
    shutdownTime?: string;   // "HH:MM" format
    shutdownRitual?: string;
    
    // Weekly Review
    brainDump?: string;
    projectStatuses?: Array<{ name: string; status: string }>;
    nextActions?: Array<{ project: string; action: string }>;
    calendarReview?: string;
    goalProgress?: Array<{ goal: string; progress: string }>;
    big3?: string[];
    rhythmBlocks?: {
      deepWork?: { start: string; end: string };
      admin?: { start: string; end: string };
      meetings?: { start: string; end: string };
      personal?: { start: string; end: string };
      recovery?: { start: string; end: string };
    };
    
    // Triage Inbox
    inboxItems?: Array<{ text: string; category: string }>;
    twoMinuteActions?: string[];
    paraCategories?: Array<{ item: string; category: 'project' | 'area' | 'resource' | 'archive' }>;
    scheduledActions?: Array<{ action: string; time: string }>;
  };
  startedAt: number;
  lastUpdatedAt: number;
  completed: boolean;
  completedAt?: number;
}

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  inputType: 'text' | 'textarea' | 'time' | 'list' | 'multi-select';
  required: boolean;
  placeholder?: string;
  defaultValue?: any;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  steps: WorkflowStep[];
  estimatedTime: string;
}

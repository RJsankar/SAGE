import { Coach } from '@/types';

export const COACHES: Coach[] = [
  {
    id: 'daily-planning',
    name: 'Daily Planning Coach',
    description: 'Start each day with intention. Plan your Daily One Thing, time-block your deep work, and set up your shutdown ritual.',
    frameworks: ['GTD', 'Essentialism', 'Deep Work'],
    timeEstimate: '5-10 min',
    workflowId: 'daily-planning',
    icon: '📅',
  },
  {
    id: 'triage-inbox',
    name: 'Triage Inbox Coach',
    description: 'Process your inbox to zero using GTD methodology. Apply the 2-minute rule, categorize with PARA, and define next actions.',
    frameworks: ['GTD', 'PARA'],
    timeEstimate: '10-20 min',
    workflowId: 'triage-inbox',
    icon: '📥',
  },
  {
    id: 'weekly-review',
    name: 'Weekly Review Coach',
    description: 'Comprehensive weekly review to clear your mind, update projects, reconcile your calendar, and plan next week\'s priorities.',
    frameworks: ['GTD', 'PARA', 'Essentialism'],
    timeEstimate: '45-60 min',
    workflowId: 'weekly-review',
    icon: '📊',
  },
  {
    id: 'deep-work',
    name: 'Deep Work Coach',
    description: 'Master focused, distraction-free work. Set up deep work blocks, manage distractions, and create shutdown rituals.',
    frameworks: ['Deep Work', 'Essentialism'],
    timeEstimate: '5-10 min',
    workflowId: 'deep-work',
    icon: '🎯',
  },
  {
    id: 'habit-builder',
    name: 'Habit Builder Coach',
    description: 'Build sustainable habits using Atomic Habits principles. Create cue-craving-response-reward loops and start with 2-minute steps.',
    frameworks: ['Atomic Habits', 'Essentialism'],
    timeEstimate: '10-15 min',
    workflowId: 'habit-builder',
    icon: '⚡',
  },
];

export const getCoachById = (id: string): Coach | undefined => {
  return COACHES.find(coach => coach.id === id);
};

export const getCoachesByFramework = (framework: string): Coach[] => {
  return COACHES.filter(coach => coach.frameworks.includes(framework));
};

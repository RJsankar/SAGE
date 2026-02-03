export interface Framework {
  id: string;
  name: string;
  description: string;
  keyConcepts: string[];
  emoji: string;
  videoUrl?: string;
}

export const FRAMEWORKS: Record<string, Framework> = {
  Essentialism: {
    id: 'essentialism',
    name: 'Essentialism',
    description: 'Essentialism is the disciplined pursuit of less. It\'s about doing less, but better. The core principle: "Less, but better." Instead of trying to do everything, focus on what\'s essential and eliminate the rest.',
    keyConcepts: ['Choose what matters most', 'Say no to everything else', 'Execute with excellence'],
    emoji: '💡',
    videoUrl: 'https://www.youtube.com/watch?v=sQK3Yr4gX8M', // Placeholder - replace with Simon's video
  },
  GTD: {
    id: 'gtd',
    name: 'GTD (Getting Things Done)',
    description: 'GTD is a productivity system by David Allen. The core idea: Get everything out of your head and into a trusted system. Process your inbox regularly, define next actions, and review weekly.',
    keyConcepts: ['Capture everything', 'Clarify what it means', 'Organize by context', 'Reflect regularly', 'Engage with confidence'],
    emoji: '📋',
    videoUrl: 'https://www.youtube.com/watch?v=example', // Placeholder
  },
  PARA: {
    id: 'para',
    name: 'PARA Method',
    description: 'PARA organizes information into four categories: Projects (outcomes with deadlines), Areas (standards to maintain), Resources (topics of interest), Archives (inactive items).',
    keyConcepts: ['Everything has a home', 'Projects are temporary', 'Areas are ongoing', 'Resources support projects/areas'],
    emoji: '🗂️',
    videoUrl: 'https://www.youtube.com/watch?v=example', // Placeholder
  },
  'Deep Work': {
    id: 'deep-work',
    name: 'Deep Work',
    description: 'Deep Work is the ability to focus without distraction on a cognitively demanding task. It involves 60-120 minute focus blocks with shutdown rituals.',
    keyConcepts: ['Focus blocks', 'Shutdown rituals', 'Distraction management', 'Flow state'],
    emoji: '🎯',
    videoUrl: 'https://www.youtube.com/watch?v=example', // Placeholder
  },
  'Atomic Habits': {
    id: 'atomic-habits',
    name: 'Atomic Habits',
    description: 'Atomic Habits focuses on small, incremental improvements. The system uses cue-craving-response-reward loops and the 2-minute rule to build sustainable habits.',
    keyConcepts: ['Cue-craving-response-reward', '2-minute rule', 'Habit stacking', 'Identity-based habits'],
    emoji: '⚡',
    videoUrl: 'https://www.youtube.com/watch?v=example', // Placeholder
  },
};

export const getFrameworkById = (id: string): Framework | undefined => {
  return Object.values(FRAMEWORKS).find(f => f.id === id);
};

export const getFrameworkByName = (name: string): Framework | undefined => {
  return FRAMEWORKS[name];
};

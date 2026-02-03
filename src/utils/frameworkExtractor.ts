import { FrameworkTag } from '@/types';

const KEYWORD_MAP: Record<string, { framework: string; emoji: string }> = {
  'next action': { framework: 'GTD', emoji: '📋' },
  'next actions': { framework: 'GTD', emoji: '📋' },
  'less but better': { framework: 'Essentialism', emoji: '💡' },
  'less, but better': { framework: 'Essentialism', emoji: '💡' },
  'focus block': { framework: 'Deep Work', emoji: '🎯' },
  'focus blocks': { framework: 'Deep Work', emoji: '🎯' },
  'deep work': { framework: 'Deep Work', emoji: '🎯' },
  'projects/areas': { framework: 'PARA', emoji: '🗂️' },
  'projects and areas': { framework: 'PARA', emoji: '🗂️' },
  'para method': { framework: 'PARA', emoji: '🗂️' },
  '2-minute': { framework: 'Atomic Habits', emoji: '⚡' },
  'two minute': { framework: 'Atomic Habits', emoji: '⚡' },
  'atomic habit': { framework: 'Atomic Habits', emoji: '⚡' },
  'atomic habits': { framework: 'Atomic Habits', emoji: '⚡' },
  'essentialism': { framework: 'Essentialism', emoji: '💡' },
  'essentialist': { framework: 'Essentialism', emoji: '💡' },
  'shutdown ritual': { framework: 'Deep Work', emoji: '🎯' },
  'shutdown rituals': { framework: 'Deep Work', emoji: '🎯' },
};

/**
 * Extracts framework tags from response text using keyword matching
 */
export function extractFrameworkTags(content: string): FrameworkTag[] {
  const tags: FrameworkTag[] = [];
  const lowerContent = content.toLowerCase();
  const foundFrameworks = new Set<string>();
  
  for (const [keyword, { framework, emoji }] of Object.entries(KEYWORD_MAP)) {
    if (lowerContent.includes(keyword.toLowerCase()) && !foundFrameworks.has(framework)) {
      // Extract concept for GTD and PARA
      let concept: string | undefined;
      if (framework === 'GTD' && lowerContent.includes('next action')) {
        concept = 'Next Actions';
      } else if (framework === 'PARA') {
        if (lowerContent.includes('project')) {
          concept = 'Projects';
        } else if (lowerContent.includes('area')) {
          concept = 'Areas';
        }
      }
      
      tags.push({
        framework,
        concept,
        emoji,
      });
      
      foundFrameworks.add(framework);
    }
  }
  
  return tags;
}

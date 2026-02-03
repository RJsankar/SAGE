import { CoachConfig } from '@/types';

/**
 * Generates a shareable deep link for coach configuration
 */
export function generateShareLink(config: CoachConfig): string {
  const encoded = btoa(JSON.stringify(config));
  return `expo://sage/coach?id=${config.id}&config=${encoded}`;
}

/**
 * Parses a share link and extracts coach configuration
 */
export function parseShareLink(link: string): CoachConfig | null {
  try {
    const match = link.match(/expo:\/\/sage\/coach\?id=(\w+)&config=(.+)/);
    if (!match) return null;
    
    const [, coachId, encodedConfig] = match;
    const config = JSON.parse(atob(encodedConfig));
    
    return {
      id: coachId,
      ...config,
    };
  } catch (error) {
    console.error('Failed to parse share link:', error);
    return null;
  }
}

/**
 * Validates a share link format
 */
export function isValidShareLink(link: string): boolean {
  return /^expo:\/\/sage\/coach\?id=\w+&config=.+$/.test(link);
}

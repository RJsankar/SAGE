import OpenAI from 'openai';
import { UserContext } from '@/types/user';
import { Coach } from '@/types/coach';
import { ChatMessage } from '@/types/chat';
import { generateSystemPrompt } from '@/utils/contextInjector';

const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY || '',
});

/**
 * Streams chat completions from OpenAI with user context injection
 */
export async function* streamChatCompletions(
  messages: ChatMessage[],
  userContext: UserContext,
  coachConfig: Coach
): AsyncGenerator<string> {
  const systemPrompt = generateSystemPrompt(userContext, coachConfig);
  
  try {
    const stream = await openai.chat.completions.create({
      model: process.env.EXPO_PUBLIC_OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages
          .filter(m => m.text)
          .map(m => ({
            role: m.user._id === 'coach' ? 'assistant' : 'user',
            content: m.text,
          })),
      ],
      stream: true,
      temperature: 0.7,
      max_tokens: 1000,
    });
    
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        yield content;
      }
    }
  } catch (error: any) {
    console.error('OpenAI API error:', error);
    throw new Error(translateError(error));
  }
}

/**
 * Retries a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3
): Promise<T> {
  let lastError: Error | null = null;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      
      // Don't retry on client errors (4xx)
      if (error.status >= 400 && error.status < 500) {
        throw error;
      }
      
      // Rate limit - wait longer
      if (error.status === 429) {
        const retryAfter = error.headers?.['retry-after'] || Math.pow(2, attempt);
        await sleep(retryAfter * 1000);
        continue;
      }
      
      // Exponential backoff: 1s, 2s, 4s
      const delay = Math.pow(2, attempt) * 1000;
      await sleep(delay);
    }
  }
  
  throw lastError || new Error('Max retries exceeded');
}

/**
 * Translates API errors to user-friendly messages
 */
function translateError(error: any): string {
  if (error.status === 429) {
    return "Simon's taking a break. Try again in a moment.";
  }
  
  if (error.status >= 500) {
    return "Can't reach our servers. Check your connection and try again.";
  }
  
  if (error.status === 401 || error.status === 403) {
    return "Authentication error. Please check your API key.";
  }
  
  return "Something unexpected happened. Please try again.";
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

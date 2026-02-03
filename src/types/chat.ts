import { IMessage } from 'react-native-gifted-chat';
import { FrameworkTag } from './coach';

export interface ChatMessage extends IMessage {
  frameworkTags?: FrameworkTag[];
  isCoach?: boolean;
}

export interface ChatSession {
  id: string;
  coachId: string;
  messages: ChatMessage[];
  workflowState?: any;
  createdAt: number;
  lastMessageAt: number;
}

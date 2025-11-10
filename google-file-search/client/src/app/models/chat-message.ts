export type ChatRole = 'user' | 'bot' | 'system';

export interface ChatSource {
  id: string;
  title: string;
  uri: string;
  snippet: string;
  score: number;
}

export interface ChatReplyMeta {
  model?: string;
  latencyMs?: number;
  fileSearch?: {
    dataset?: string;
    maxChunks?: number;
    citations?: boolean;
  };
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
  meta?: ChatReplyMeta;
  sources?: ChatSource[];
  variant?: 'default' | 'error';
}

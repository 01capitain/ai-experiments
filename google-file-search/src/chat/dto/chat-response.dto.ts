import { ChatRole } from './chat-message.dto';

export interface ChatReplyMeta {
  model: string;
  latencyMs: number;
  fileSearch?: {
    dataset?: string;
    maxChunks?: number;
    citations?: boolean;
  };
}

export interface ChatReplyDto {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  meta: ChatReplyMeta;
}

export interface ChatSourceDto {
  id: string;
  title: string;
  uri: string;
  snippet: string;
  score: number;
}

export interface ChatResponseDto {
  reply: ChatReplyDto;
  sources?: ChatSourceDto[];
}

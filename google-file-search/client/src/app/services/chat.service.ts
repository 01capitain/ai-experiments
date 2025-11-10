import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { ChatHealthResponse, HealthStatus } from '../models/chat-health';
import { ChatMessage, ChatReplyMeta, ChatSource } from '../models/chat-message';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private readonly apiBase = environment.apiBaseUrl ?? '/api';
  private readonly sessionId = crypto.randomUUID();

  private readonly messagesSubject = new BehaviorSubject<ChatMessage[]>([
    this.createMessage(
      'bot',
      'Hi there! I am connected to the Nest chat API stub. Send a prompt to see the round trip in action.'
    )
  ]);
  readonly messages$ = this.messagesSubject.asObservable();

  private readonly processingSubject = new BehaviorSubject<boolean>(false);
  readonly isProcessing$ = this.processingSubject.asObservable();

  private readonly healthSubject = new BehaviorSubject<HealthStatus>({
    state: 'checking',
    message: 'Checking backend connectivity…'
  });
  readonly healthStatus$ = this.healthSubject.asObservable();

  constructor(private readonly http: HttpClient) {
    void this.checkHealth();
  }

  async sendMessage(rawContent: string): Promise<void> {
    const content = rawContent.trim();
    if (!content || this.processingSubject.value) {
      return;
    }

    const userMessage = this.createMessage('user', content);
    this.appendMessage(userMessage);
    this.processingSubject.next(true);

    try {
      const response = await firstValueFrom(
        this.http.post<ChatApiResponse>(`${this.apiBase}/chat/messages`, this.buildRequestPayload(userMessage))
      );

      const assistantMessage = this.mapReplyToMessage(response);
      this.appendMessage(assistantMessage);
    } catch (error) {
      const systemMessage = this.createMessage(
        'system',
        'Unable to reach the chat API. Please confirm the Nest server is running on port 3000.'
      );
      systemMessage.variant = 'error';
      this.appendMessage(systemMessage);
      console.error('Chat API error', error);
    } finally {
      this.processingSubject.next(false);
    }
  }

  async checkHealth(): Promise<void> {
    this.healthSubject.next({
      state: 'checking',
      message: 'Checking backend connectivity…'
    });

    try {
      const response = await firstValueFrom(
        this.http.get<ChatHealthResponse>(`${this.apiBase}/chat/health`)
      );

      this.healthSubject.next({
        state: response.status,
        message:
          response.status === 'ok'
            ? 'Connected to Nest chat API'
            : 'Chat API reported an error',
        checkedAt: new Date(response.timestamp),
        details: response
      });
    } catch (error) {
      this.healthSubject.next({
        state: 'error',
        message: 'Unable to reach chat API'
      });
      console.error('Chat health check failed', error);
    }
  }

  private appendMessage(message: ChatMessage): void {
    this.messagesSubject.next([...this.messagesSubject.value, message]);
  }

  private createMessage(role: ChatMessage['role'], content: string): ChatMessage {
    return {
      id: crypto.randomUUID(),
      role,
      content,
      timestamp: new Date()
    };
  }

  private mapReplyToMessage(response: ChatApiResponse): ChatMessage {
    return {
      id: response.reply.id,
      role: response.reply.role,
      content: response.reply.content,
      timestamp: new Date(response.reply.createdAt),
      meta: response.reply.meta,
      sources: response.sources
    };
  }

  private buildRequestPayload(userMessage: ChatMessage): ChatApiRequest {
    return {
      sessionId: this.sessionId,
      message: {
        id: userMessage.id,
        role: 'user',
        content: userMessage.content
      },
      context: {
        source: 'web-client',
        metadata: {
          lang: navigator.language ?? 'en',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }
      },
      fileSearch: {
        maxChunks: 8,
        citations: true
      }
    };
  }
}

interface ChatApiRequest {
  sessionId?: string;
  message: {
    id: string;
    role: 'user';
    content: string;
  };
  context?: {
    source?: string;
    metadata?: Record<string, unknown>;
  };
  fileSearch?: {
    dataset?: string;
    maxChunks?: number;
    citations?: boolean;
  };
}

interface ChatApiResponse {
  reply: {
    id: string;
    role: 'bot';
    content: string;
    createdAt: string;
    meta?: ChatReplyMeta;
  };
  sources?: ChatSource[];
}

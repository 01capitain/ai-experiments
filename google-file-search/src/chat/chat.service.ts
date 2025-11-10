import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { ChatHealthResponseDto } from './dto/chat-health-response.dto';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatResponseDto, ChatSourceDto } from './dto/chat-response.dto';

@Injectable()
export class ChatService {
  private readonly defaultModel: string;

  constructor(private readonly configService: ConfigService) {
    this.defaultModel =
      this.configService.get<string>('GOOGLE_MODEL') ?? 'models/gemini-1.5-pro';
  }

  async generateReply(payload: ChatRequestDto): Promise<ChatResponseDto> {
    const trimmedContent = payload?.message?.content?.trim();

    if (!trimmedContent) {
      throw new BadRequestException('message.content is required');
    }

    const dataset =
      payload.fileSearch?.dataset ??
      this.configService.get<string>('GOOGLE_FILE_SEARCH_DATASET');
    const maxChunks = payload.fileSearch?.maxChunks ?? 8;
    const citations = payload.fileSearch?.citations ?? true;

    const reply = {
      id: randomUUID(),
      role: 'bot' as const,
      content: this.buildMockContent(trimmedContent, dataset),
      createdAt: new Date().toISOString(),
      meta: {
        model: this.defaultModel,
        latencyMs: this.randomLatency(),
        fileSearch: dataset
          ? {
              dataset,
              maxChunks,
              citations,
            }
          : undefined,
      },
    };

    const sources = citations
      ? this.buildMockSources(trimmedContent, dataset)
      : undefined;

    return {
      reply,
      sources,
    };
  }

  getHealthStatus(): ChatHealthResponseDto {
    const datasetConfigured = Boolean(
      this.configService.get('GOOGLE_FILE_SEARCH_DATASET'),
    );
    const dataStoreConfigured = Boolean(
      this.configService.get('GOOGLE_FILE_SEARCH_DATA_STORE'),
    );
    const apiKeyConfigured = Boolean(this.configService.get('GOOGLE_API_KEY'));

    return {
      status: 'ok',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      fileSearch: {
        datasetConfigured,
        dataStoreConfigured,
        apiKeyConfigured,
      },
    };
  }

  private buildMockContent(prompt: string, dataset?: string | null): string {
    const datasetLabel = dataset ?? 'your connected knowledge base';
    return [
      `You asked: "${prompt}".`,
      `In the real implementation I will query ${datasetLabel} using Google Generative AI File Search and cite the most relevant snippets.`,
      'For now this is a stub so you can iterate on the UI and transport layer.',
    ].join(' ');
  }

  private buildMockSources(
    prompt: string,
    dataset?: string | null,
  ): ChatSourceDto[] {
    const sourceDataset = dataset ?? 'helpkit-handbook';
    return [
      {
        id: randomUUID(),
        title: `Overview from ${sourceDataset}`,
        uri: `${sourceDataset}://article/${encodeURIComponent(
          prompt.toLowerCase().replace(/\s+/g, '-'),
        )}`,
        snippet: `Summary related to "${prompt}" pulled from ${sourceDataset}. Replace this with real citations from google.fileSearch().`,
        score: Number((0.7 + Math.random() * 0.3).toFixed(2)),
      },
    ];
  }

  private randomLatency(): number {
    return 120 + Math.round(Math.random() * 80);
  }
}

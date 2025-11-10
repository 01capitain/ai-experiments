import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ChatMessageDto } from './dto/chat-message.dto';

@Injectable()
export class ChatService {
  /**
   * Store or forward an incoming chat message. For now we simply echo back
   * metadata that a real implementation could persist.
   */
  async handleIncomingMessage(
    payload: ChatMessageDto,
  ): Promise<{
    messageId: string;
    receivedAt: string;
    conversationId?: string;
    metadata?: Record<string, unknown>;
  }> {
    if (!payload?.message?.trim()) {
      throw new BadRequestException('message is required');
    }

    return {
      messageId: randomUUID(),
      receivedAt: new Date().toISOString(),
      conversationId: payload.conversationId,
      metadata: payload.metadata,
    };
  }
}

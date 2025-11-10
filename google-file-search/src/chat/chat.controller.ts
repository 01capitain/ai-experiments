import { Body, Controller, Post } from '@nestjs/common';
import { ChatMessageDto } from './dto/chat-message.dto';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('messages')
  async receiveMessage(@Body() payload: ChatMessageDto) {
    return this.chatService.handleIncomingMessage(payload);
  }
}

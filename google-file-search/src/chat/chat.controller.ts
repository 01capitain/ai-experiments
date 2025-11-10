import { Body, Controller, Get, Post } from '@nestjs/common';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post('messages')
  async receiveMessage(@Body() payload: ChatRequestDto) {
    return this.chatService.generateReply(payload);
  }

  @Get('health')
  async health() {
    return this.chatService.getHealthStatus();
  }
}

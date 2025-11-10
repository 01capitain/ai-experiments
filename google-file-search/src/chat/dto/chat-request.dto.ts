import { Type } from 'class-transformer';
import { IsOptional, IsString, ValidateNested } from 'class-validator';
import { ChatContextDto } from './chat-context.dto';
import { ChatFileSearchOptionsDto } from './chat-file-search.dto';
import { ChatMessageDto } from './chat-message.dto';

export class ChatRequestDto {
  @IsOptional()
  @IsString()
  sessionId?: string | null;

  @ValidateNested()
  @Type(() => ChatMessageDto)
  message!: ChatMessageDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ChatContextDto)
  context?: ChatContextDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ChatFileSearchOptionsDto)
  fileSearch?: ChatFileSearchOptionsDto;
}

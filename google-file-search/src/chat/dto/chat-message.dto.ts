import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export type ChatRole = 'user' | 'bot';

export class ChatMessageDto {
  @IsString()
  @IsNotEmpty()
  id!: string;

  @IsIn(['user', 'bot'])
  role!: ChatRole;

  @IsString()
  @IsNotEmpty()
  content!: string;
}

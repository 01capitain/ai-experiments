import { IsObject, IsOptional, IsString } from 'class-validator';

export class ChatContextDto {
  @IsOptional()
  @IsString()
  source?: string;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
}

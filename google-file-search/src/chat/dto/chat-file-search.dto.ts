import { IsBoolean, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class ChatFileSearchOptionsDto {
  @IsOptional()
  @IsString()
  dataset?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(64)
  maxChunks?: number;

  @IsOptional()
  @IsBoolean()
  citations?: boolean;
}

import { Body, Controller, Post } from '@nestjs/common';
import { HelpkitIndexRequestDto } from './dto/helpkit-index-request.dto';
import { FilesearchService } from './filesearch.service';

@Controller('filesearch')
export class FilesearchController {
  constructor(private readonly filesearchService: FilesearchService) {}

  @Post('upload/helpkit')
  async triggerHelpkitIndex(
    @Body() request: HelpkitIndexRequestDto,
  ): Promise<{
    jobId: string;
    status: 'queued';
    source: 'helpkit';
    forceReindex: boolean;
    startedAt: string;
    sourceUrl?: string;
  }> {
    return this.filesearchService.triggerHelpkitIndex(request ?? {});
  }
}

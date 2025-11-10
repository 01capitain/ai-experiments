import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { HelpkitIndexRequestDto } from './dto/helpkit-index-request.dto';

@Injectable()
export class FilesearchService {
  /**
   * Pretend to queue a new indexing job for HelpKit documents.
   * Returns a payload that callers can use to poll for status later.
   */
  async triggerHelpkitIndex(
    request: HelpkitIndexRequestDto = {},
  ): Promise<{
    jobId: string;
    status: 'queued';
    source: 'helpkit';
    forceReindex: boolean;
    startedAt: string;
    sourceUrl?: string;
  }> {
    return {
      jobId: randomUUID(),
      status: 'queued',
      source: 'helpkit',
      forceReindex: Boolean(request.forceReindex),
      startedAt: new Date().toISOString(),
      ...(request.sourceUrl ? { sourceUrl: request.sourceUrl } : {}),
    };
  }
}

export class HelpkitIndexRequestDto {
  /**
   * When true, downstream ingestion can ignore caches and force a full crawl.
   */
  forceReindex?: boolean;

  /**
   * Optional URL that points to a specific HelpKit export to ingest.
   */
  sourceUrl?: string;
}

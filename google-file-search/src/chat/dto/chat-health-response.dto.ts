export interface ChatHealthResponseDto {
  status: 'ok' | 'error';
  version: string;
  timestamp: string;
  fileSearch: {
    datasetConfigured: boolean;
    dataStoreConfigured: boolean;
    apiKeyConfigured: boolean;
  };
}

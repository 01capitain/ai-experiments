export interface ChatHealthResponse {
  status: 'ok' | 'error';
  version: string;
  timestamp: string;
  fileSearch: {
    datasetConfigured: boolean;
    dataStoreConfigured: boolean;
    apiKeyConfigured: boolean;
  };
}

export type HealthState = 'checking' | 'ok' | 'error';

export interface HealthStatus {
  state: HealthState;
  message: string;
  checkedAt?: Date;
  details?: ChatHealthResponse;
}

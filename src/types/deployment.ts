export type EnvironmentType = 'BLUE' | 'GREEN';

export type HealthStatus = 'healthy' | 'degraded' | 'unhealthy';

export interface SystemMemoryInfo {
  rss: string;
  heapUsed: string;
  heapTotal: string;
  rssBytes: number;
  heapUsedBytes: number;
  heapTotalBytes: number;
}

export interface SystemTelemetry {
  nodeVersion: string;
  platform: string;
  arch: string;
  memory: SystemMemoryInfo;
  uptimeSeconds: number;
  uptimeFormatted: string;
}

export interface HealthResponse {
  status: HealthStatus;
  timestamp: string;
  uptime: number;
  environment: EnvironmentType;
  version: string;
  deploymentId: string;
  strategy: string;
  system: {
    nodeVersion: string;
    platform: string;
    arch: string;
    memory: {
      rss: string;
      heapUsed: string;
      heapTotal: string;
    };
  };
}

export interface VersionResponse {
  version: string;
  environment: EnvironmentType;
  deploymentId: string;
  deployedAt: string;
  strategy: string;
  deployMessage: string;
}

export interface AppConfig {
  environment: EnvironmentType;
  version: string;
  deploymentId: string;
  deployedAt: string;
  deployMessage: string;
  port: string;
  strategy: string;
}

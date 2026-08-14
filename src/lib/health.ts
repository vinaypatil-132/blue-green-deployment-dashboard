import { getAppConfig } from './config';
import { HealthResponse, SystemTelemetry, VersionResponse } from '@/types/deployment';

function formatBytesToMB(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export function formatUptime(seconds: number): string {
  const d = Math.floor(seconds / (3600 * 24));
  const h = Math.floor((seconds % (3600 * 24)) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  const parts = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0 || d > 0) parts.push(`${h}h`);
  if (m > 0 || h > 0 || d > 0) parts.push(`${m}m`);
  parts.push(`${s}s`);

  return parts.join(' ');
}

export function getSystemTelemetry(): SystemTelemetry {
  const mem = process.memoryUsage();
  const uptimeSeconds = Math.floor(process.uptime());

  return {
    nodeVersion: process.version,
    platform: process.platform,
    arch: process.arch,
    uptimeSeconds,
    uptimeFormatted: formatUptime(uptimeSeconds),
    memory: {
      rss: formatBytesToMB(mem.rss),
      heapUsed: formatBytesToMB(mem.heapUsed),
      heapTotal: formatBytesToMB(mem.heapTotal),
      rssBytes: mem.rss,
      heapUsedBytes: mem.heapUsed,
      heapTotalBytes: mem.heapTotal,
    },
  };
}

export function getHealthData(): HealthResponse {
  const config = getAppConfig();
  const telemetry = getSystemTelemetry();

  return {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: telemetry.uptimeSeconds,
    environment: config.environment,
    version: config.version,
    deploymentId: config.deploymentId,
    strategy: config.strategy,
    system: {
      nodeVersion: telemetry.nodeVersion,
      platform: telemetry.platform,
      arch: telemetry.arch,
      memory: {
        rss: telemetry.memory.rss,
        heapUsed: telemetry.memory.heapUsed,
        heapTotal: telemetry.memory.heapTotal,
      },
    },
  };
}

export function getVersionData(): VersionResponse {
  const config = getAppConfig();

  return {
    version: config.version,
    environment: config.environment,
    deploymentId: config.deploymentId,
    deployedAt: config.deployedAt,
    strategy: config.strategy,
    deployMessage: config.deployMessage,
  };
}

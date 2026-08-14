import { AppConfig, EnvironmentType } from '@/types/deployment';

function resolveEnvironment(envValue?: string): EnvironmentType {
  const normalized = (envValue || '').trim().toUpperCase();
  if (normalized === 'GREEN') {
    return 'GREEN';
  }
  return 'BLUE';
}

const serverStartTime = new Date().toISOString();

export function getAppConfig(): AppConfig {
  const envType = resolveEnvironment(process.env.ACTIVE_ENVIRONMENT);
  const version = process.env.APP_VERSION || '1.0.0';
  const deploymentId = process.env.DEPLOYMENT_ID || `dep-${envType.toLowerCase()}-${version}-01`;
  const deployedAt = process.env.DEPLOYED_AT || serverStartTime;
  const deployMessage = process.env.DEPLOY_MESSAGE || `Production release ${version} (${envType} environment)`;
  const port = process.env.PORT || '3000';

  return {
    environment: envType,
    version,
    deploymentId,
    deployedAt,
    deployMessage,
    port,
    strategy: 'Blue-Green',
  };
}

import { getAppConfig } from '@/lib/config';
import { getHealthData, getSystemTelemetry } from '@/lib/health';
import { Header } from '@/components/Header';
import { EnvironmentBanner } from '@/components/EnvironmentBanner';
import { MetricsGrid } from '@/components/MetricsGrid';
import { RuntimeTelemetry } from '@/components/RuntimeTelemetry';
import { DeploymentDetails } from '@/components/DeploymentDetails';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const config = getAppConfig();
  const healthData = getHealthData();
  const telemetry = getSystemTelemetry();

  const themeClass = config.environment === 'GREEN' ? 'theme-green' : 'theme-blue';

  return (
    <div className={`dashboard-container ${themeClass}`}>
      <Header environment={config.environment} version={config.version} />

      <main className="main-content">
        {/* Hero Environment Banner */}
        <EnvironmentBanner
          environment={config.environment}
          version={config.version}
          deploymentId={config.deploymentId}
          strategy={config.strategy}
        />

        {/* Primary Metrics Grid */}
        <MetricsGrid
          environment={config.environment}
          version={config.version}
          deploymentId={config.deploymentId}
          healthStatus={healthData.status}
          strategy={config.strategy}
        />

        {/* 2-Column Telemetry & Deployment Details */}
        <div className="dashboard-columns">
          <RuntimeTelemetry initialTelemetry={telemetry} />

          <DeploymentDetails
            deploymentId={config.deploymentId}
            deployedAt={config.deployedAt}
            deployMessage={config.deployMessage}
            environment={config.environment}
            version={config.version}
          />
        </div>

        {/* Architecture Pipeline Visualizer */}
        <ArchitectureDiagram
          environment={config.environment}
          version={config.version}
        />
      </main>

      <footer className="dashboard-footer">
        <div className="footer-inner">
          <div>
            <span>Blue-Green Deployment Dashboard</span> • <span>Samsung S25 / Termux Ready</span>
          </div>
          <div className="mono">
            Node: {telemetry.nodeVersion} • Env: {config.environment} • Port: {config.port}
          </div>
        </div>
      </footer>
    </div>
  );
}

import { getAppConfig } from '@/lib/config';
import { getHealthData, getSystemTelemetry } from '@/lib/health';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { DeploymentStatusCard } from '@/components/DeploymentStatusCard';
import { Footer } from '@/components/Footer';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const config = getAppConfig();
  const healthData = getHealthData();
  const telemetry = getSystemTelemetry();

  return (
    <div className="compact-page-wrapper">
      {/* 1. SaaS Header */}
      <Header environment={config.environment} version={config.version} />

      <main className="compact-main-content">
        {/* 2. Focused Hero Section */}
        <HeroSection environment={config.environment} version={config.version} />

        {/* 3. Single Compact Deployment Status Card */}
        <DeploymentStatusCard
          environment={config.environment}
          version={config.version}
          deploymentId={config.deploymentId}
          deployedAt={config.deployedAt}
          strategy={config.strategy}
          healthStatus={healthData.status}
          port={config.port}
          telemetry={telemetry}
        />
      </main>

      {/* 4. Compact Footer */}
      <Footer
        nodeVersion={telemetry.nodeVersion}
        environment={config.environment}
        port={config.port}
      />
    </div>
  );
}

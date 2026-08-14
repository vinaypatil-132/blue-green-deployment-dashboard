import React from 'react';
import { LayersIcon, TagIcon, GitCommitIcon, ActivityIcon, ShieldCheckIcon } from './Icons';
import { EnvironmentType, HealthStatus } from '@/types/deployment';

interface MetricsGridProps {
  environment: EnvironmentType;
  version: string;
  deploymentId: string;
  healthStatus: HealthStatus;
  strategy: string;
}

export function MetricsGrid({
  environment,
  version,
  deploymentId,
  healthStatus,
  strategy,
}: MetricsGridProps) {
  const isGreen = environment === 'GREEN';

  return (
    <div className="metrics-grid">
      {/* Active Environment Card */}
      <div className="metric-card">
        <div className="metric-header">
          <span>Active Environment</span>
          <div className="metric-icon-box">
            <LayersIcon size={16} />
          </div>
        </div>
        <div className="metric-body">
          <div className="metric-value" style={{ color: isGreen ? '#10b981' : '#3b82f6' }}>
            {environment}
          </div>
          <div className="metric-subtext">Configured runtime target</div>
        </div>
      </div>

      {/* Application Version Card */}
      <div className="metric-card">
        <div className="metric-header">
          <span>Application Version</span>
          <div className="metric-icon-box">
            <TagIcon size={16} />
          </div>
        </div>
        <div className="metric-body">
          <div className="metric-value mono">v{version}</div>
          <div className="metric-subtext">Current release artifact</div>
        </div>
      </div>

      {/* Deployment ID Card */}
      <div className="metric-card">
        <div className="metric-header">
          <span>Deployment ID</span>
          <div className="metric-icon-box">
            <GitCommitIcon size={16} />
          </div>
        </div>
        <div className="metric-body">
          <div className="metric-value mono" style={{ fontSize: '1.15rem' }}>
            {deploymentId}
          </div>
          <div className="metric-subtext">Unique release identifier</div>
        </div>
      </div>

      {/* Health Status Card */}
      <div className="metric-card">
        <div className="metric-header">
          <span>Health Status</span>
          <div className="metric-icon-box">
            <ActivityIcon size={16} />
          </div>
        </div>
        <div className="metric-body">
          <div className="metric-value" style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot green" />
            <span>{healthStatus.toUpperCase()}</span>
          </div>
          <div className="metric-subtext">All internal probes passing</div>
        </div>
      </div>

      {/* Deployment Strategy Card */}
      <div className="metric-card">
        <div className="metric-header">
          <span>Deployment Strategy</span>
          <div className="metric-icon-box">
            <ShieldCheckIcon size={16} />
          </div>
        </div>
        <div className="metric-body">
          <div className="metric-value" style={{ fontSize: '1.25rem' }}>
            {strategy}
          </div>
          <div className="metric-subtext">Zero-downtime switchable pattern</div>
        </div>
      </div>
    </div>
  );
}

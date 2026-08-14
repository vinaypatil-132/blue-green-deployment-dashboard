'use client';

import React, { useEffect, useState } from 'react';
import {
  LayersIcon,
  TagIcon,
  GitCommitIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ActivityIcon,
  ExternalLinkIcon,
  ClockIcon,
  CpuIcon,
} from './Icons';
import { EnvironmentType, HealthStatus, SystemTelemetry } from '@/types/deployment';

interface DeploymentStatusCardProps {
  environment: EnvironmentType;
  version: string;
  deploymentId: string;
  deployedAt: string;
  strategy: string;
  healthStatus: HealthStatus;
  port: string;
  telemetry: SystemTelemetry;
}

export function DeploymentStatusCard({
  environment,
  version,
  deploymentId,
  deployedAt,
  strategy,
  healthStatus,
  port,
  telemetry,
}: DeploymentStatusCardProps) {
  const [uptimeSec, setUptimeSec] = useState(telemetry.uptimeSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  let formattedDate = deployedAt;
  try {
    const dateObj = new Date(deployedAt);
    if (!isNaN(dateObj.getTime())) {
      formattedDate = dateObj.toUTCString();
    }
  } catch {
    // Keep raw string fallback
  }

  const formatSeconds = (sec: number) => {
    const d = Math.floor(sec / (3600 * 24));
    const h = Math.floor((sec % (3600 * 24)) / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);

    const parts = [];
    if (d > 0) parts.push(`${d}d`);
    if (h > 0 || d > 0) parts.push(`${h}h`);
    if (m > 0 || h > 0 || d > 0) parts.push(`${m}m`);
    parts.push(`${s}s`);
    return parts.join(' ');
  };

  return (
    <section id="deployment-status" className="status-section-compact">
      <div className="compact-container">
        {/* The Single Compact Deployment Status Card */}
        <div className="deployment-status-card">
          {/* Card Top Bar */}
          <div className="status-card-header">
            <div className="status-header-title">
              <div className="status-header-icon">
                <ActivityIcon size={18} />
              </div>
              <div>
                <h2 className="status-card-heading">Deployment Status</h2>
                <p className="status-card-subheading">
                  Live runtime parameters & environment state
                </p>
              </div>
            </div>

            <div className="status-badges-group">
              <div className="live-status-pill">
                <span className="pulse-dot-green" />
                <span className="mono">TRAFFIC: LIVE</span>
              </div>
              <span className="status-env-pill mono">
                NODE: {environment}
              </span>
            </div>
          </div>

          {/* 6 Essential Metadata Metrics Grid */}
          <div className="status-metrics-grid">
            {/* 1. Active Environment */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <LayersIcon size={15} />
                <span>Active Environment</span>
              </div>
              <div className="metric-meta-value mono" style={{ color: '#F53838' }}>
                {environment}
              </div>
              <span className="metric-meta-caption">Port {port} runtime instance</span>
            </div>

            {/* 2. Version */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <TagIcon size={15} />
                <span>Version</span>
              </div>
              <div className="metric-meta-value mono">
                v{version}
              </div>
              <span className="metric-meta-caption">Current release bundle</span>
            </div>

            {/* 3. Deployment ID */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <GitCommitIcon size={15} />
                <span>Deployment ID</span>
              </div>
              <div className="metric-meta-value mono" style={{ fontSize: '0.95rem' }}>
                {deploymentId}
              </div>
              <span className="metric-meta-caption mono" style={{ fontSize: '0.7rem' }}>
                Deployed: {formattedDate}
              </span>
            </div>

            {/* 4. Status */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <CheckCircleIcon size={15} />
                <span>Status</span>
              </div>
              <div className="metric-meta-value status-healthy-text">
                <span className="pulse-dot-green" style={{ width: '8px', height: '8px' }} />
                <span>{healthStatus.toUpperCase()}</span>
              </div>
              <span className="metric-meta-caption">All internal probes passing</span>
            </div>

            {/* 5. Strategy */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <ShieldCheckIcon size={15} />
                <span>Strategy</span>
              </div>
              <div className="metric-meta-value">
                {strategy}
              </div>
              <span className="metric-meta-caption">Failover & zero-downtime cutover</span>
            </div>

            {/* 6. Traffic */}
            <div className="status-metric-item">
              <div className="metric-meta-label">
                <ActivityIcon size={15} />
                <span>Traffic</span>
              </div>
              <div className="metric-meta-value mono" style={{ color: '#10B981' }}>
                LIVE (100%)
              </div>
              <span className="metric-meta-caption">Routed via Caddy :8080</span>
            </div>
          </div>

          {/* Footer Bar of the Card: Runtime Telemetry & JSON Endpoints */}
          <div className="status-card-footer">
            <div className="status-telemetry-summary">
              <div className="telemetry-chip mono">
                <CpuIcon size={14} />
                <span>Node {telemetry.nodeVersion} ({telemetry.platform}/{telemetry.arch})</span>
              </div>
              <div className="telemetry-chip mono">
                <ClockIcon size={14} />
                <span>Uptime: {formatSeconds(uptimeSec)}</span>
              </div>
              <div className="telemetry-chip mono">
                <span>Heap: {telemetry.memory.heapUsed}</span>
              </div>
            </div>

            <div className="status-endpoints-actions">
              <a
                href="/health"
                target="_blank"
                rel="noreferrer"
                className="endpoint-badge-link mono"
              >
                <span className="method-tag">GET</span>
                <span>/health</span>
                <ExternalLinkIcon size={12} />
              </a>

              <a
                href="/version"
                target="_blank"
                rel="noreferrer"
                className="endpoint-badge-link mono"
              >
                <span className="method-tag">GET</span>
                <span>/version</span>
                <ExternalLinkIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

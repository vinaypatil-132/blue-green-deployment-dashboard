import React from 'react';
import { GitCommitIcon, ClockIcon, InfoIcon, CheckCircleIcon } from './Icons';

interface DeploymentDetailsProps {
  deploymentId: string;
  deployedAt: string;
  deployMessage: string;
  environment: string;
  version: string;
}

export function DeploymentDetails({
  deploymentId,
  deployedAt,
  deployMessage,
  environment,
  version,
}: DeploymentDetailsProps) {
  let formattedDate = deployedAt;
  try {
    const dateObj = new Date(deployedAt);
    if (!isNaN(dateObj.getTime())) {
      formattedDate = dateObj.toUTCString();
    }
  } catch {
    // Keep original string if invalid date
  }

  return (
    <div className="section-card">
      <div className="section-card-header">
        <h3 className="section-title">
          <GitCommitIcon size={18} />
          <span>Deployment & API Endpoints</span>
        </h3>
        <span className="badge badge-healthy">Active Target</span>
      </div>

      <div className="telemetry-list">
        <div className="telemetry-row">
          <div className="telemetry-label">
            <GitCommitIcon size={15} />
            <span>Deployment ID</span>
          </div>
          <div className="telemetry-value mono" style={{ fontSize: '0.8rem' }}>
            {deploymentId}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <ClockIcon size={15} />
            <span>Deployed At</span>
          </div>
          <div className="telemetry-value mono" style={{ fontSize: '0.8rem' }}>
            {formattedDate}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <InfoIcon size={15} />
            <span>Release Message</span>
          </div>
          <div className="telemetry-value" style={{ fontWeight: 500, fontSize: '0.82rem' }}>
            {deployMessage}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <CheckCircleIcon size={15} />
            <span>Traffic Status</span>
          </div>
          <div className="telemetry-value" style={{ color: '#10b981' }}>
            Serving Traffic ({environment} v{version})
          </div>
        </div>
      </div>

      <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <a href="/health" target="_blank" rel="noreferrer" className="endpoint-box">
          <div>
            <span className="endpoint-method">GET</span>
            <span className="endpoint-path">/health</span>
          </div>
          <span className="endpoint-desc">JSON health probe & system stats</span>
        </a>

        <a href="/version" target="_blank" rel="noreferrer" className="endpoint-box">
          <div>
            <span className="endpoint-method">GET</span>
            <span className="endpoint-path">/version</span>
          </div>
          <span className="endpoint-desc">JSON version & environment metadata</span>
        </a>
      </div>
    </div>
  );
}

import React from 'react';
import { LayersIcon, ArrowRightIcon } from './Icons';
import { EnvironmentType } from '@/types/deployment';

interface ArchitectureDiagramProps {
  environment: EnvironmentType;
  version: string;
}

export function ArchitectureDiagram({ environment, version }: ArchitectureDiagramProps) {
  const isBlue = environment === 'BLUE';
  const isGreen = environment === 'GREEN';

  return (
    <div className="pipeline-container">
      <div className="section-card-header">
        <h3 className="section-title">
          <LayersIcon size={18} />
          <span>Blue-Green Target Pipeline Architecture</span>
        </h3>
        <span className="badge" style={{ backgroundColor: 'var(--bg-muted)', color: 'var(--text-secondary)' }}>
          DevOps Pipeline Model
        </span>
      </div>

      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        Demonstrating zero-downtime Blue-Green traffic routing. The active instance responds to health probes before reverse-proxy cutover.
      </p>

      <div className="pipeline-flow">
        {/* Step 1: GitHub */}
        <div className="pipeline-node">
          <span className="node-title">GitHub</span>
          <span className="node-desc">Source Code</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 2: GitHub Actions */}
        <div className="pipeline-node">
          <span className="node-title">CI / CD</span>
          <span className="node-desc">Actions</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 3: Build & Test */}
        <div className="pipeline-node">
          <span className="node-title">Build & Test</span>
          <span className="node-desc">Next.js Bundle</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 4: PM2 Process Manager */}
        <div className="pipeline-node">
          <span className="node-title">PM2</span>
          <span className="node-desc">Daemon Manager</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 5: Blue vs Green Cluster Node */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className={`pipeline-node ${isBlue ? 'active-node' : ''}`} style={{ minWidth: '120px' }}>
            <span className="node-title" style={{ color: '#60a5fa' }}>
              BLUE {isBlue && '● ACTIVE'}
            </span>
            <span className="node-desc">{isBlue ? `v${version} (Live)` : 'Standby Node'}</span>
          </div>

          <div className={`pipeline-node ${isGreen ? 'active-node' : ''}`} style={{ minWidth: '120px' }}>
            <span className="node-title" style={{ color: '#34d399' }}>
              GREEN {isGreen && '● ACTIVE'}
            </span>
            <span className="node-desc">{isGreen ? `v${version} (Live)` : 'Standby Node'}</span>
          </div>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 6: Health Check */}
        <div className="pipeline-node">
          <span className="node-title">Health Check</span>
          <span className="node-desc">/health & /version</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 7: Caddy Reverse Proxy */}
        <div className="pipeline-node">
          <span className="node-title">Caddy</span>
          <span className="node-desc">Reverse Proxy</span>
        </div>

        <ArrowRightIcon size={16} className="pipeline-arrow" />

        {/* Step 8: Tailscale */}
        <div className="pipeline-node">
          <span className="node-title">Tailscale</span>
          <span className="node-desc">Secure Mesh VPN</span>
        </div>
      </div>
    </div>
  );
}

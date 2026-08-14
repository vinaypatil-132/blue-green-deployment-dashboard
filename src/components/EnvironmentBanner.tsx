import React from 'react';
import { ShieldCheckIcon, TagIcon, GitCommitIcon } from './Icons';
import { EnvironmentType } from '@/types/deployment';

interface EnvironmentBannerProps {
  environment: EnvironmentType;
  version: string;
  deploymentId: string;
  strategy: string;
}

export function EnvironmentBanner({
  environment,
  version,
  deploymentId,
  strategy,
}: EnvironmentBannerProps) {
  const isGreen = environment === 'GREEN';

  return (
    <div className="hero-banner">
      <div className="hero-banner-inner">
        <div className="hero-info">
          <div className="hero-eyebrow">
            <ShieldCheckIcon size={16} />
            <span>Active Instance Environment</span>
          </div>

          <div className="hero-title-group">
            <h2 className="hero-env-name">{environment} ENVIRONMENT</h2>
            <span className="hero-version-pill mono">v{version}</span>
          </div>

          <div className="hero-meta-row">
            <div className="hero-meta-item mono">
              <GitCommitIcon size={15} />
              <span>Deployment ID: {deploymentId}</span>
            </div>
            <div className="hero-meta-item">
              <TagIcon size={15} />
              <span>Deployment Strategy: {strategy}</span>
            </div>
          </div>
        </div>

        <div className="hero-live-beacon">
          <span className={`pulse-dot ${isGreen ? 'green' : 'blue'}`} />
          <div className="hero-beacon-text">
            <span>Live Node Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}

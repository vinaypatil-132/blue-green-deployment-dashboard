'use client';

import React from 'react';
import { BrandLogoIcon, GitHubIcon, ExternalLinkIcon } from './Icons';
import { EnvironmentType } from '@/types/deployment';

interface HeaderProps {
  environment: EnvironmentType;
  version: string;
}

export function Header({ environment, version }: HeaderProps) {
  return (
    <header className="navbar-compact">
      <div className="compact-container">
        <div className="navbar-inner">
          {/* Brand */}
          <div className="brand-wrapper">
            <BrandLogoIcon size={32} />
            <div className="brand-text-group">
              <span className="brand-title-text">
                Blue-Green <span>Deploy</span>
              </span>
              <span className="brand-subtitle-text">Zero-Downtime Infrastructure</span>
            </div>
          </div>

          {/* Actions & Metadata */}
          <div className="navbar-actions">
            <div className="env-meta-pill mono" title={`Active Node: ${environment}`}>
              <span className="pulse-dot-green" />
              <span>{environment} • v{version}</span>
            </div>

            <a
              href="/health"
              target="_blank"
              rel="noreferrer"
              className="nav-action-link mono"
              title="JSON Health Probe"
            >
              <span>/health</span>
              <ExternalLinkIcon size={13} />
            </a>

            <a
              href="/version"
              target="_blank"
              rel="noreferrer"
              className="nav-action-link mono"
              title="JSON Version Metadata"
            >
              <span>/version</span>
              <ExternalLinkIcon size={13} />
            </a>

            <a
              href="https://github.com/vinaypatil-132/blue-green-deployment-dashboard"
              target="_blank"
              rel="noreferrer"
              className="btn-github-nav"
              title="GitHub Repository"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

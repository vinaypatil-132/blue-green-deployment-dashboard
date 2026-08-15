import React from 'react';
import { ArrowRightIcon, GitHubIcon, LayersIcon } from './Icons';
import { DeploymentFlowIllustration } from './Illustrations';
import { EnvironmentType } from '@/types/deployment';

interface HeroSectionProps {
  environment: EnvironmentType;
  version: string;
}

export function HeroSection({ environment, version }: HeroSectionProps) {
  return (
    <section className="hero-compact-section">
      <div className="compact-container">
        <div className="hero-compact-grid">
          {/* Left Column: Technical Narrative & Actions */}
          <div className="hero-left-content">
            {/* Small Project Badge */}
            <div className="project-badge">
              <LayersIcon size={15} />
              <span>Blue-Green Deployment</span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-main-title">
              Deploy with Confidence using <span>Blue-Green Deployments</span>.
            </h1>

            {/* Short Description */}
            <p className="hero-main-description">
              This project demonstrates zero-downtime deployment using two isolated
              environments, automated CI/CD, Tailscale, PM2 and Caddy.
            </p>

            {/* Two Simple Buttons */}
            <div className="hero-action-buttons">
              <a href="#deployment-status" className="btn-coral-primary">
                <span>View Project</span>
                <ArrowRightIcon size={16} />
              </a>

              <a
                href="https://github.com/vinaypatil-132/blue-green-deployment-dashboard"
                target="_blank"
                rel="noreferrer"
                className="btn-github-outline"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact BLUE → GREEN → LIVE Visual Card */}
          <div className="hero-right-illustration">
            <DeploymentFlowIllustration environment={environment} version={version} />
          </div>
        </div>
      </div>
    </section>
  );
}

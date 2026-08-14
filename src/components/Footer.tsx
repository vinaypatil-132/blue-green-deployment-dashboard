import React from 'react';

interface FooterProps {
  nodeVersion: string;
  environment: string;
  port: string;
}

export function Footer({ nodeVersion, environment, port }: FooterProps) {
  return (
    <footer className="footer-compact">
      <div className="compact-container">
        <div className="footer-compact-inner">
          <div className="footer-copy">
            <span>Blue-Green Deployment Showcase</span> • <span>Zero-Downtime Infrastructure</span>
          </div>
          <div className="footer-meta-tags mono">
            <span>Node {nodeVersion}</span>
            <span>•</span>
            <span>Target: {environment} (Port {port})</span>
            <span>•</span>
            <span>Proxy: Caddy (:8080)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

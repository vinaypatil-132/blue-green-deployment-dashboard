import React from 'react';
import { EnvironmentType } from '@/types/deployment';

interface DeploymentFlowProps {
  environment: EnvironmentType;
  version: string;
}

export function DeploymentFlowIllustration({ environment, version }: DeploymentFlowProps) {
  const isBlue = environment === 'BLUE';
  const isGreen = environment === 'GREEN';

  return (
    <div className="flow-card-container">
      {/* Visual Header */}
      <div className="flow-card-header">
        <div className="flow-card-title-group">
          <span className="flow-card-eyebrow">Zero-Downtime Pipeline</span>
          <h3 className="flow-card-title">Deployment State Architecture</h3>
        </div>
        <div className="live-traffic-badge">
          <span className="pulse-dot-green" />
          <span>TRAFFIC ROUTED</span>
        </div>
      </div>

      {/* SVG Pipeline Diagram: BLUE → GREEN → LIVE */}
      <div className="flow-svg-wrapper">
        <svg
          viewBox="0 0 460 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        >
          {/* Background Ambient Glow */}
          <rect width="460" height="220" rx="16" fill="#FAFBFC" />

          {/* BLUE Box */}
          <g transform="translate(24, 40)">
            <rect
              width="100"
              height="76"
              rx="12"
              fill={isBlue ? '#FFF0F0' : '#FFFFFF'}
              stroke={isBlue ? '#F53838' : '#E2E8F0'}
              strokeWidth={isBlue ? '2' : '1.5'}
              filter={isBlue ? 'drop-shadow(0px 8px 16px rgba(245, 56, 56, 0.15))' : 'none'}
            />
            {/* Status dot */}
            <circle cx="20" cy="24" r="5" fill={isBlue ? '#10B981' : '#94A3B8'} />
            <text x="32" y="28" fill="#0B132A" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              BLUE
            </text>
            <text x="20" y="48" fill="#4F5665" fontSize="11" fontWeight="500" fontFamily="sans-serif">
              Port 3001
            </text>
            <text x="20" y="64" fill={isBlue ? '#F53838' : '#94A3B8'} fontSize="10" fontWeight="700" fontFamily="monospace">
              {isBlue ? `● v${version} (LIVE)` : 'Standby'}
            </text>
          </g>

          {/* Connecting Arrow 1 */}
          <g transform="translate(130, 70)">
            <line x1="0" y1="8" x2="28" y2="8" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="28,4 36,8 28,12" fill="#94A3B8" />
          </g>

          {/* GREEN Box */}
          <g transform="translate(172, 40)">
            <rect
              width="100"
              height="76"
              rx="12"
              fill={isGreen ? '#FFF0F0' : '#FFFFFF'}
              stroke={isGreen ? '#F53838' : '#E2E8F0'}
              strokeWidth={isGreen ? '2' : '1.5'}
              filter={isGreen ? 'drop-shadow(0px 8px 16px rgba(245, 56, 56, 0.15))' : 'none'}
            />
            {/* Status dot */}
            <circle cx="20" cy="24" r="5" fill={isGreen ? '#10B981' : '#94A3B8'} />
            <text x="32" y="28" fill="#0B132A" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              GREEN
            </text>
            <text x="20" y="48" fill="#4F5665" fontSize="11" fontWeight="500" fontFamily="sans-serif">
              Port 3002
            </text>
            <text x="20" y="64" fill={isGreen ? '#F53838' : '#94A3B8'} fontSize="10" fontWeight="700" fontFamily="monospace">
              {isGreen ? `● v${version} (LIVE)` : 'Standby'}
            </text>
          </g>

          {/* Connecting Arrow 2 */}
          <g transform="translate(278, 70)">
            <line x1="0" y1="8" x2="28" y2="8" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="28,4 36,8 28,12" fill="#94A3B8" />
          </g>

          {/* CADDY / LIVE Box */}
          <g transform="translate(320, 32)">
            <rect
              width="116"
              height="92"
              rx="14"
              fill="#0B132A"
              filter="drop-shadow(0px 10px 20px rgba(11, 19, 42, 0.2))"
            />
            <circle cx="22" cy="24" r="5" fill="#10B981" />
            <circle cx="22" cy="24" r="9" fill="#10B981" fillOpacity="0.25" />
            <text x="36" y="28" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
              CADDY
            </text>
            <text x="20" y="50" fill="#94A3B8" fontSize="11" fontWeight="500" fontFamily="sans-serif">
              Reverse Proxy
            </text>
            <rect x="20" y="58" width="76" height="20" rx="4" fill="#1E293B" />
            <text x="26" y="72" fill="#38BDF8" fontSize="10" fontWeight="700" fontFamily="monospace">
              Port 8080 ➔ {environment}
            </text>
          </g>

          {/* Bottom Footnote Line */}
          <g transform="translate(24, 148)">
            <rect width="412" height="52" rx="10" fill="#FFFFFF" stroke="#EEEFF2" strokeWidth="1" />
            {/* Shield icon */}
            <circle cx="26" cy="26" r="12" fill="#ECFDF5" />
            <path d="M22 26l3 3 6-6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="48" y="23" fill="#0B132A" fontSize="11.5" fontWeight="700" fontFamily="sans-serif">
              Zero-Downtime Switch Verified
            </text>
            <text x="48" y="38" fill="#64748B" fontSize="10.5" fontWeight="500" fontFamily="sans-serif">
              Target responds to health probes before Caddy instant cutover.
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

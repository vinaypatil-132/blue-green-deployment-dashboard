'use client';

import React, { useEffect, useState } from 'react';
import { LayersIcon, ActivityIcon } from './Icons';
import { EnvironmentType } from '@/types/deployment';

interface HeaderProps {
  environment: EnvironmentType;
  version: string;
}

export function Header({ environment, version }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const isGreen = environment === 'GREEN';

  return (
    <header className="dashboard-header">
      <div className="header-inner">
        <div className="brand-section">
          <div className="brand-logo">
            <LayersIcon size={20} />
          </div>
          <div>
            <h1 className="brand-title">Blue-Green Deployment Dashboard</h1>
            <p className="brand-subtitle">DevOps Demonstration Architecture - Testing</p>
          </div>
        </div>

        <div className="header-meta">
          <div className={`badge ${isGreen ? 'badge-env-green' : 'badge-env-blue'}`}>
            <span className={`pulse-dot ${isGreen ? 'green' : 'blue'}`} />
            <span>{environment} INSTANCE • v{version}</span>
          </div>

          <div className="badge badge-healthy">
            <ActivityIcon size={14} />
            <span>HEALTHY</span>
          </div>

          {currentTime && (
            <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {currentTime} UTC
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

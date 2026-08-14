'use client';

import React, { useEffect, useState } from 'react';
import { TerminalIcon, CpuIcon, ClockIcon, SmartphoneIcon } from './Icons';
import { SystemTelemetry } from '@/types/deployment';

interface RuntimeTelemetryProps {
  initialTelemetry: SystemTelemetry;
}

export function RuntimeTelemetry({ initialTelemetry }: RuntimeTelemetryProps) {
  const [uptimeSeconds, setUptimeSeconds] = useState(initialTelemetry.uptimeSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptimeSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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
    <div className="section-card">
      <div className="section-card-header">
        <h3 className="section-title">
          <TerminalIcon size={18} />
          <span>Runtime & System Telemetry</span>
        </h3>
        <span className="badge badge-healthy">Online</span>
      </div>

      <div className="telemetry-list">
        <div className="telemetry-row">
          <div className="telemetry-label">
            <CpuIcon size={15} />
            <span>Node.js Runtime</span>
          </div>
          <div className="telemetry-value mono">{initialTelemetry.nodeVersion}</div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <SmartphoneIcon size={15} />
            <span>OS & Architecture</span>
          </div>
          <div className="telemetry-value mono">
            {initialTelemetry.platform} / {initialTelemetry.arch}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <ClockIcon size={15} />
            <span>Process Uptime</span>
          </div>
          <div className="telemetry-value mono" style={{ color: '#10b981' }}>
            {formatSeconds(uptimeSeconds)}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <span>Heap Memory (Used / Total)</span>
          </div>
          <div className="telemetry-value mono">
            {initialTelemetry.memory.heapUsed} / {initialTelemetry.memory.heapTotal}
          </div>
        </div>

        <div className="telemetry-row">
          <div className="telemetry-label">
            <span>Resident Set Size (RSS)</span>
          </div>
          <div className="telemetry-value mono">{initialTelemetry.memory.rss}</div>
        </div>
      </div>
    </div>
  );
}

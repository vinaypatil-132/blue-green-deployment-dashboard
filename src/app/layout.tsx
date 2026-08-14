import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DeployFlow — Zero-Downtime Blue-Green Deployment Platform',
  description:
    'Modern DevOps platform demonstrating seamless zero-downtime Blue-Green deployments with automated health verification and real-time telemetry.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

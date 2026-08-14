import { NextResponse } from 'next/server';
import { getVersionData } from '@/lib/health';

export const dynamic = 'force-dynamic';

export async function GET() {
  const versionInfo = getVersionData();
  return NextResponse.json(versionInfo, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Content-Type': 'application/json',
    },
  });
}

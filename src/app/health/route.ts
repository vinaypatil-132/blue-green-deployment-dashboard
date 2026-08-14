import { NextResponse } from 'next/server';
import { getHealthData } from '@/lib/health';

export const dynamic = 'force-dynamic';

export async function GET() {
  const health = getHealthData();
  return NextResponse.json(health, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
      'Content-Type': 'application/json',
    },
  });
}

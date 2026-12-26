// Next.js Route Handler with Redis cache
import { NextRequest, NextResponse } from 'next/server';
import { cacheGetOrSet, getRedis } from '@/lib/cache';

const API_URL = process.env.DJANGO_API_URL || 'http://localhost:8000';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1';
  const cacheKey = `patients:list:${page}`;

  const data = await cacheGetOrSet(cacheKey, async () => {
    const res = await fetch(`${API_URL}/api/patients?page=${page}`);
    if (!res.ok) throw new Error('API error');
    return res.json();
  }, 60);

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const res = await fetch(`${API_URL}/api/patients`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();

  const r = await getRedis();
  const keys = await r.keys('patients:*');
  if (keys.length) await r.del(keys);

  return NextResponse.json(data, { status: res.status });
}

import { NextRequest, NextResponse } from 'next/server';
import { cacheGetOrSet } from '@/lib/cache';

const API_URL = process.env.DJANGO_API_URL || 'http://localhost:8000';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const data = await cacheGetOrSet(
    `patients:detail:${params.id}`,
    async () => {
      const res = await fetch(`${API_URL}/api/patients/${params.id}`);
      if (!res.ok) return null;
      return res.json();
    },
    300
  );

  if (!data) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json(data);
}

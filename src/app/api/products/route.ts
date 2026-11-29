import { NextRequest, NextResponse } from 'next/server';
import { fetchProductsData } from '@/lib/sheetFetcher';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const customUrl = searchParams.get('sheetUrl') || undefined;
    const forceRefresh = searchParams.get('refresh') === 'true' || searchParams.get('refresh') === '1';

    const data = await fetchProductsData(customUrl, forceRefresh);

    return NextResponse.json(data, {
      status: 200,
      headers: {
        'Cache-Control': forceRefresh ? 'no-cache, no-store' : 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch product catalog';
    return NextResponse.json(
      {
        products: [],
        categories: [],
        retailers: [],
        lastUpdated: new Date().toISOString(),
        source: 'fallback-cache',
        error: message,
        totalActive: 0,
        totalInactive: 0,
      },
      { status: 500 }
    );
  }
}

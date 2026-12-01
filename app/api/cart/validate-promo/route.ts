import { NextResponse } from 'next/server';
import { withSupabase } from '@supabase/server';

/**
 * POST /api/cart/validate-promo
 * Body: { code: string }
 * Description: Promo codes are disabled because the store is no longer offering discounts.
 */
export const POST = withSupabase({ auth: 'none' }, async (req, _ctx) => {
  try {
    const { code } = await req.json();

    if (!code) {
      return NextResponse.json({ error: 'MISSING_CODE' }, { status: 400 });
    }

    return NextResponse.json({ error: 'INVALID_CODE' }, { status: 404 });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'INTERNAL_SERVER_ERROR';
    console.error('[POST /api/cart/validate-promo]', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
});

import { NextResponse } from 'next/server';
/**
 * POST /api/cart/validate-promo
 * Body: { code: string }
 * Description: Promo codes are disabled.
 */
export const POST = async () => NextResponse.json({ error: 'PROMOS_DISABLED' }, { status: 410 });

import { NextRequest, NextResponse } from 'next/server';
import { getPayPalAccessToken, getPayPalApiBase } from '@/lib/paypal';

const ORDER_ID_REGEX = /^[A-Z0-9]{10,30}$/i;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const orderID = typeof body?.orderID === 'string' ? body.orderID.trim() : '';

    if (!ORDER_ID_REGEX.test(orderID)) {
      return NextResponse.json({ error: 'Invalid PayPal order ID.' }, { status: 400 });
    }

    const accessToken = await getPayPalAccessToken();

    const response = await fetch(
      `${getPayPalApiBase()}/v2/checkout/orders/${encodeURIComponent(orderID)}/capture`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { error: 'Unable to capture PayPal payment.' },
        { status: 502 }
      );
    }

    if (data?.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: `Payment not completed (status: ${data?.status || 'UNKNOWN'}).` },
        { status: 400 }
      );
    }

    const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
    return NextResponse.json({
      status: 'COMPLETED',
      id: data.id,
      amount: capture?.amount?.value ?? null,
      currency: capture?.amount?.currency_code ?? 'USD',
    });
  } catch (error) {
    console.error('PayPal capture-order error:', error);
    return NextResponse.json(
      { error: 'Payment verification failed.' },
      { status: 500 }
    );
  }
}

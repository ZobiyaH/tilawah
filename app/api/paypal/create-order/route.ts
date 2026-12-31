import { NextRequest, NextResponse } from 'next/server';
import {
  getPayPalAccessToken,
  getPayPalApiBase,
  validateCurrency,
  validateDonationAmount,
} from '@/lib/paypal';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validAmount = validateDonationAmount(body?.amount);
    if (!validAmount) {
      return NextResponse.json(
        { error: 'Please enter a valid amount between $1.00 and $10,000.00.' },
        { status: 400 }
      );
    }

    const currency = validateCurrency(body?.currency);
    const accessToken = await getPayPalAccessToken();

    const response = await fetch(`${getPayPalApiBase()}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: currency,
              value: validAmount,
            },
            description: 'Support Tilawah - Voluntary Contribution',
          },
        ],
        application_context: {
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
        },
      }),
      cache: 'no-store',
    });

    const data = await response.json();
    if (!response.ok || !data?.id) {
      return NextResponse.json(
        { error: 'Unable to create PayPal order. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ id: data.id });
  } catch (error) {
    console.error('PayPal create-order error:', error);
    return NextResponse.json(
      { error: 'Payment service is temporarily unavailable.' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawAmount = typeof body?.amount === 'string' ? parseFloat(body.amount) : Number(body?.amount);

    if (!Number.isFinite(rawAmount) || rawAmount < 10 || rawAmount > 500000) {
      return NextResponse.json(
        { error: 'Please enter a valid amount between ₹10 and ₹5,00,000.' },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: 'Razorpay credentials are not configured on the server.' },
        { status: 500 }
      );
    }

    const amountInPaise = Math.round(rawAmount * 100);
    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `tilawah_${Date.now()}`,
        notes: {
          purpose: 'Voluntary Support Contribution',
        },
      }),
      cache: 'no-store',
    });

    const data = await response.json();
    if (!response.ok || !data?.id) {
      return NextResponse.json(
        { error: 'Unable to create Razorpay order. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      keyId,
    });
  } catch (error) {
    console.error('Razorpay create-order error:', error);
    return NextResponse.json(
      { error: 'Payment service is temporarily unavailable.' },
      { status: 500 }
    );
  }
}

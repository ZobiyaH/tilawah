const PAYPAL_API_BASE =
  process.env.PAYPAL_API_BASE || 'https://api-m.sandbox.paypal.com';

const ALLOWED_CURRENCIES = new Set(['USD', 'EUR', 'GBP', 'CAD', 'AUD']);

export function getPayPalApiBase(): string {
  return PAYPAL_API_BASE.replace(/\/+$/, '');
}

export function validateCurrency(currency: unknown): string {
  if (typeof currency === 'string' && ALLOWED_CURRENCIES.has(currency.toUpperCase())) {
    return currency.toUpperCase();
  }
  return 'USD';
}

export function validateDonationAmount(rawAmount: unknown): string | null {
  const num = typeof rawAmount === 'string' ? parseFloat(rawAmount) : Number(rawAmount);
  if (!Number.isFinite(num) || num < 1 || num > 10000) {
    return null;
  }
  return num.toFixed(2);
}

export async function getPayPalAccessToken(): Promise<string> {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials are not configured on the server.');
  }

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const response = await fetch(`${getPayPalApiBase()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to authenticate with PayPal: ${response.status} ${text}`);
  }

  const data = (await response.json()) as { access_token?: string };
  if (!data.access_token) {
    throw new Error('PayPal OAuth response missing access_token.');
  }

  return data.access_token;
}

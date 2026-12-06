import crypto from 'crypto';

export interface UserRegisteredPayload {
  event: 'user_registered';
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  provider?: string | null;
  civicPoints?: number;
  tier?: string;
  createdAt: string;
}

/**
 * Dispatches an authenticated event to the n8n webhook on the Hostinger VPS.
 * Signs the payload with an HMAC-SHA256 signature passed via the X-ReCiti-Signature header.
 */
export async function dispatchUserRegistered(data: UserRegisteredPayload): Promise<void> {
  const webhookUrl = process.env.N8N_USER_EVENT_WEBHOOK_URL || process.env.N8N_WEBHOOK_URL;
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET || 'reciti_dev_secret_change_me';

  if (!webhookUrl) {
    console.warn('[webhookDispatcher] N8N_USER_EVENT_WEBHOOK_URL not configured. Skipping webhook dispatch.');
    return;
  }

  const payloadString = JSON.stringify(data);
  const signature = crypto
    .createHmac('sha256', webhookSecret)
    .update(payloadString)
    .digest('hex');

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-ReCiti-Signature': signature,
      },
      body: payloadString,
    });

    if (!res.ok) {
      console.error(`[webhookDispatcher] Webhook returned HTTP ${res.status}: ${res.statusText}`);
    } else {
      console.log(`[webhookDispatcher] Successfully dispatched user_registered event for UID: ${data.uid}`);
    }
  } catch (err) {
    console.error('[webhookDispatcher] Network error calling n8n webhook:', err);
  }
}

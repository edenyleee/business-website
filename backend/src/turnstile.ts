import { Request, Response } from 'express';
import FormData from 'form-data';
import fetch from 'node-fetch';
import crypto from 'crypto';

const SECRET_KEY = process.env.TURNSTILE_SECRET;

export async function handlePost(req: Request, res: Response) {
  try {
    const token = req.body['cf-turnstile-response'];
    const ip = req.headers['cf-connecting-ip'] || req.ip;

    if (!token) {
      return res.status(400).json({ success: false, error: 'Missing Turnstile token' });
    }

    const idempotencyKey = crypto.randomUUID();
    const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

    const verify = async () => {
      const formData = new FormData();
      formData.append('secret', SECRET_KEY!);
      formData.append('response', token);
      formData.append('remoteip', ip as string);
      formData.append('idempotency_key', idempotencyKey);

      const result = await fetch(url, {
        method: 'POST',
        body: formData,
        headers: formData.getHeaders()
      });
      return result.json();
    };

    const firstOutcome = await verify();
    if (!firstOutcome.success) {
      console.error('Initial verification failed:', firstOutcome);
      return res.status(403).json({ success: false, error: 'Initial verification failed', details: firstOutcome });
    }

    const secondOutcome = await verify();
    if (!secondOutcome.success) {
      console.error('Repeat verification failed:', secondOutcome);
      return res.status(403).json({ success: false, error: 'Repeat verification failed', details: secondOutcome });
    }

    return res.json({ success: true });

  } catch (err) {
    console.error('Turnstile verification error:', err);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
}

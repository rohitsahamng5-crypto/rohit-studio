import crypto from 'crypto';

const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-key-12345';
const TOKEN_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

export function signToken(data) {
  const expiresAt = Date.now() + TOKEN_EXPIRY;
  const payload = JSON.stringify({ ...data, expiresAt });
  const payloadB64 = Buffer.from(payload).toString('base64');
  
  const hmac = crypto.createHmac('sha256', SESSION_SECRET);
  hmac.update(payloadB64);
  const signature = hmac.digest('hex');
  
  return `${payloadB64}.${signature}`;
}

export function verifyToken(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  
  const [payloadB64, signature] = parts;
  
  // Verify signature
  const hmac = crypto.createHmac('sha256', SESSION_SECRET);
  hmac.update(payloadB64);
  const expectedSignature = hmac.digest('hex');
  
  if (signature !== expectedSignature) return null;
  
  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString('utf8'));
    if (Date.now() > payload.expiresAt) return null; // Expired
    return payload;
  } catch (e) {
    return null;
  }
}

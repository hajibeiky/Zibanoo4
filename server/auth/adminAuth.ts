import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32);

function getSessionSecret(): Buffer {
  const envSecret = process.env.SESSION_SECRET || process.env.CONFIG_ENCRYPTION_SECRET;
  if (envSecret && envSecret.trim().length >= 16) {
    return crypto.createHash('sha256').update(envSecret.trim()).digest();
  }
  return EPHEMERAL_SESSION_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, hexHash] = parts;
  if (!salt || !hexHash) return false;
  const actualBuf = Buffer.from(hexHash, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (actualBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(actualBuf, derivedBuf);
}

export function verifyEnvAdminPassword(inputPassword: string, envPassword: string): boolean {
  const inputHash = crypto.createHash('sha256').update(inputPassword).digest();
  const envHash = crypto.createHash('sha256').update(envPassword).digest();
  return crypto.timingSafeEqual(inputHash, envHash);
}

export function issueAdminToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + 12 * 60 * 60 * 1000; // 12 hours
  const payload = Buffer.from(
    JSON.stringify({
      sub: 'simulator-admin',
      iat: now,
      exp: expiresAt,
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  return {
    token: `${payload}.${signature}`,
    expiresAt,
  };
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest();
  const providedSig = Buffer.from(signature, 'base64url');
  if (expectedSig.length !== providedSig.length) return false;
  if (!crypto.timingSafeEqual(expectedSig, providedSig)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (decoded?.sub !== 'simulator-admin') return false;
    if (typeof decoded?.exp !== 'number' || Date.now() > decoded.exp) return false;
    return true;
  } catch {
    return false;
  }
}

export function extractBearerToken(authHeader: string | undefined): string | null {
  if (!authHeader) return null;
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  return match ? match[1] : null;
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!verifyAdminToken(token)) {
    res.status(401).json({
      error: 'نشست مدیریتی معتبر نیست یا منقضی شده است. لطفاً مجدداً وارد شوید.',
    });
    return;
  }
  next();
}

// Simple in-memory sliding-window rate limiter
const rateBuckets = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const existing = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs);
  if (existing.length >= maxRequests) {
    rateBuckets.set(key, existing);
    return false;
  }
  existing.push(now);
  rateBuckets.set(key, existing);
  return true;
}

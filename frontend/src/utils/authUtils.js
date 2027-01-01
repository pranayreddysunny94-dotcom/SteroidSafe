/**
 * Frontend-only authentication demonstration utilities.
 *
 * SECURITY NOTICE:
 * Client-side hashing and browser storage are strictly for educational
 * demonstration. They do NOT provide production-grade security.
 * Real applications MUST authenticate on a trusted backend using modern
 * password hashing (e.g., Argon2, bcrypt, scrypt), HTTPS, and HttpOnly
 * server-side session cookies or signed tokens.
 */

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function generateSaltHex(byteLength = 16) {
  const bytes = new Uint8Array(byteLength);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === 'function') {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Computes a salted SHA-256 hex digest using the browser Web Crypto API
 * so plain-text passwords are never stored in LocalStorage.
 */
export async function hashPassword(password, saltHex) {
  const input = `${saltHex}:${String(password)}`;
  if (!globalThis.crypto?.subtle) {
    throw new Error('Web Crypto API is unavailable in this browser.');
  }
  const encoded = new TextEncoder().encode(input);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function evaluatePasswordStrength(password) {
  const value = String(password || '');
  if (!value) return { score: 0, label: 'Empty', tone: 'muted' };
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  if (score <= 1) return { score: 25, label: 'Weak', tone: 'danger' };
  if (score === 2) return { score: 50, label: 'Fair', tone: 'warning' };
  if (score === 3) return { score: 75, label: 'Good', tone: 'info' };
  return { score: 100, label: 'Strong', tone: 'success' };
}

export function validatePassword(password) {
  const value = String(password || '');
  if (value.length < 8) return 'Password must be at least 8 characters long.';
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return 'Password must include at least one letter and one number.';
  }
  return '';
}

export function sanitizeUser(record) {
  if (!record) return null;
  return {
    id: record.id,
    name: record.name,
    email: record.email,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt || record.createdAt,
  };
}

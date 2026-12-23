import { ToolboxError } from '../core/errors.js';
import { assertString } from '../core/validate.js';
import { decodeBase64 } from './base64.js';

/**
 * Decodes a JWT header, payload, and timing metadata without verifying its cryptographic signature.
 * @param {string} token
 * @param {{ nowSeconds?: number }} [options]
 */
export function decodeJwt(token, options = {}) {
  const raw = assertString(token, 'token').trim();
  const segments = raw.split('.');
  if (segments.length !== 3) {
    throw new ToolboxError('INVALID_JWT', 'JWT must contain exactly three dot-separated segments');
  }

  let header;
  let payload;
  try {
    header = JSON.parse(decodeBase64(segments[0]));
    payload = JSON.parse(decodeBase64(segments[1]));
  } catch {
    throw new ToolboxError('INVALID_JWT', 'JWT header or payload is not valid Base64URL JSON');
  }

  const now = options.nowSeconds ?? Math.floor(Date.now() / 1000);
  const exp = typeof payload.exp === 'number' ? payload.exp : null;
  const nbf = typeof payload.nbf === 'number' ? payload.nbf : null;
  const iat = typeof payload.iat === 'number' ? payload.iat : null;

  return {
    header,
    payload,
    signature: segments[2],
    algorithm: typeof header.alg === 'string' ? header.alg : null,
    issuedAt: iat !== null ? new Date(iat * 1000).toISOString() : null,
    notBefore: nbf !== null ? new Date(nbf * 1000).toISOString() : null,
    expiresAt: exp !== null ? new Date(exp * 1000).toISOString() : null,
    isExpired: exp !== null ? now >= exp : null,
    isNotYetValid: nbf !== null ? now < nbf : null,
    secondsUntilExpiry: exp !== null ? exp - now : null,
    warning: 'Decoded without signature verification. Do not trust claims without server-side verification.',
  };
}

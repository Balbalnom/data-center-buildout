// Shared-password gate for the whole site (HTTP Basic auth), run by Vercel
// Routing Middleware before any file is served.
// Set SITE_USER and SITE_PASSWORD in Vercel → Project → Settings →
// Environment Variables (Production and Preview), then redeploy.
// Fails closed: if either variable is missing, every request gets a 503.
import { next } from '@vercel/functions';

export const config = { matcher: '/:path*' };

const REALM = 'Data Center Buildout';
const PRIVATE = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

// Compare without stopping at the first mismatched character.
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function text(body, status, extra = {}) {
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', ...PRIVATE, ...extra },
  });
}

export default function middleware(request) {
  const user = process.env.SITE_USER;
  const pass = process.env.SITE_PASSWORD;
  if (!user || !pass) {
    return text('This site is private, and its password has not been set up yet.', 503);
  }

  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    let decoded = '';
    try { decoded = atob(header.slice(6)); } catch { decoded = ''; }
    const i = decoded.indexOf(':');
    if (i >= 0) {
      const okUser = safeEqual(decoded.slice(0, i), user);
      const okPass = safeEqual(decoded.slice(i + 1), pass);
      if (okUser && okPass) return next({ headers: PRIVATE });
    }
  }

  return text('Password required.', 401, {
    'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
  });
}

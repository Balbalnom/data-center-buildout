// Shared-password gate for the whole site (HTTP Basic auth). Next.js 16 runs
// proxy.ts (formerly middleware.ts) on the Node.js runtime before every request,
// including the JS bundles, which contain the page data.
//
// Set SITE_USER and SITE_PASSWORD in Vercel → Project → Settings → Environment
// Variables, then redeploy.
// - Production fails closed: if either variable is missing, every request gets a 503.
// - Preview deployments without the variables are let through, because Vercel
//   Authentication already restricts previews to the team. Set the variables for
//   Preview too if previews should also ask for the password.
// - `next dev` on your own machine is let through.
import { createHash, timingSafeEqual } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';

export const config = { matcher: '/:path*' };

const REALM = 'Data Center Buildout';
const PRIVATE = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };

// Hash both sides so the comparison takes the same time whatever the lengths.
const digest = (s: string) => createHash('sha256').update(s, 'utf8').digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

function text(body: string, status: number, extra: Record<string, string> = {}) {
  return new NextResponse(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...PRIVATE, ...extra } });
}

export function proxy(request: NextRequest) {
  const user = process.env.SITE_USER;
  const pass = process.env.SITE_PASSWORD;
  if (!user || !pass) {
    if (process.env.NODE_ENV === 'development' || process.env.VERCEL_ENV === 'preview') return NextResponse.next();
    return text('This site is private, and its password has not been set up yet.', 503);
  }

  const header = request.headers.get('authorization') || '';
  if (header.startsWith('Basic ')) {
    const decoded = Buffer.from(header.slice(6), 'base64').toString('utf8');
    const i = decoded.indexOf(':');
    if (i >= 0) {
      const okUser = same(decoded.slice(0, i), user);
      const okPass = same(decoded.slice(i + 1), pass);
      if (okUser && okPass) {
        const res = NextResponse.next();
        for (const [k, v] of Object.entries(PRIVATE)) res.headers.set(k, v);
        return res;
      }
    }
  }
  return text('Password required.', 401, { 'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"` });
}

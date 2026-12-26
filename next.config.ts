import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Content-Security-Policy.
 * Pages are statically rendered, so per-request nonces are not available;
 * 'unsafe-inline' is kept for the framework's inline bootstrap only. Everything
 * else is locked to same-origin: no third-party scripts, frames, or connections.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' blob:${isDev ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Old URLs keep their search equity.
  async redirects() {
    return [
      // Canonical host: the bare domain always redirects to www.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'tuskinnovations.in' }],
        destination: 'https://www.tuskinnovations.in/:path*',
        permanent: true,
      },
      { source: '/services', destination: '/#practices', permanent: true },
      { source: '/services/electronics-pcb', destination: '/hardware', permanent: true },
      { source: '/services/product-development', destination: '/hardware', permanent: true },
      { source: '/services/ai-solutions', destination: '/ai-agents', permanent: true },
      { source: '/technology', destination: '/electronics-agent-kit', permanent: true },
      { source: '/open-source', destination: '/electronics-agent-kit', permanent: true },
      { source: '/insights', destination: '/electronics-agent-kit', permanent: true },
      { source: '/insights/:slug', destination: '/electronics-agent-kit', permanent: true },
    ];
  },
};

export default nextConfig;

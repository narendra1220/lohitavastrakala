/**
 * Free-tier offer API for Cloudflare Pages (static site).
 *
 * Deploy once:
 *   cd workers/offer-api
 *   npx wrangler kv namespace create OFFER_KV
 *   # paste id into wrangler.toml
 *   npx wrangler deploy
 *
 * Then set site env NEXT_PUBLIC_OFFER_URL=https://lohita-offer-api.<you>.workers.dev
 *
 * Update monthly (no site redeploy):
 *   npx wrangler kv key put --binding=OFFER_KV offer '{"enabled":true,"percentOff":30,"eyebrow":"September offer","id":"2026-09"}'
 *
 * Or Cloudflare Dashboard → Workers → KV → edit key `offer` (JSON).
 */

export interface Env {
  OFFER_KV: KVNamespace;
  CORS_ORIGIN?: string;
}

const KEY = "offer";

const fallback = {
  enabled: true,
  percentOff: 25,
  eyebrow: "Festival offer",
  title: "Flat",
  body: "Ask on WhatsApp — a person answers.",
  ctaLabel: "Ask on WhatsApp",
  delayMs: 900,
};

function corsHeaders(origin: string | undefined): HeadersInit {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Cache-Control": "public, max-age=60",
    "Content-Type": "application/json; charset=utf-8",
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const headers = corsHeaders(env.CORS_ORIGIN);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "GET") {
      return new Response(JSON.stringify({ error: "method not allowed" }), {
        status: 405,
        headers,
      });
    }

    const raw = await env.OFFER_KV.get(KEY);
    const body = raw ?? JSON.stringify(fallback);

    return new Response(body, { status: 200, headers });
  },
};

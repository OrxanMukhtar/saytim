import { put, list } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  'Cache-Control': 'no-store',
};
const response = (data, status = 200) => Response.json(data, { status, headers });
const validSlug = (slug) => typeof slug === 'string' && /^[a-z0-9][a-z0-9-]{0,35}$/.test(slug);

export default {
  async fetch(request) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (request.method === 'GET') {
    const slug = new URL(request.url).searchParams.get('slug')?.toLowerCase();
    if (!validSlug(slug)) return response({ error: 'Invalid site address' }, 400);
    try {
      const { blobs } = await list({ prefix: `sites/${slug}.` });
      const file = blobs.find((item) => item.pathname.startsWith(`sites/${slug}.`));
      if (!file) return response({ error: 'Site not found' }, 404);
      const saved = await fetch(file.url, { cache: 'no-store' });
      if (!saved.ok) return response({ error: 'Site data unavailable' }, 502);
      return response({ site: await saved.json() });
    } catch (error) {
      console.error('Site lookup failed', error);
      return response({ error: 'Storage is not configured. Connect a Vercel Blob store and deploy again.' }, 503);
    }
  }
  if (request.method === 'POST') {
    let body;
    try { body = await request.json(); } catch { return response({ error: 'Invalid JSON' }, 400); }
    const { slug, site } = body || {};
    if (!validSlug(slug?.toLowerCase()) || !site || typeof site !== 'object') {
      return response({ error: 'Invalid site payload' }, 400);
    }
    const normalized = slug.toLowerCase();
    try {
      const { blobs } = await list({ prefix: `sites/${normalized}.` });
      const exists = blobs.find((item) => item.pathname.startsWith(`sites/${normalized}.`));
      if (exists) return response({ error: 'Address already taken' }, 409);
      const file = `sites/${normalized}.${randomUUID()}.json`;
      const blob = await put(file, JSON.stringify({ site }), {
        access: 'public',
        contentType: 'application/json; charset=utf-8',
        addRandomSuffix: false,
        cacheControlMaxAge: 60,
      });
      return response({ ok: true, url: blob.url }, 201);
    } catch (error) {
      console.error('Site publish failed', error);
      return response({ error: 'Storage is not configured. Connect a Vercel Blob store and deploy again.' }, 503);
    }
  }
    return response({ error: 'Method not allowed' }, 405);
  },
};

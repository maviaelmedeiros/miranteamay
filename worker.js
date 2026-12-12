const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/sync') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: CORS });
      }
      const kv = env.MIRANTE_KV || env.MIRANTE_AMAY_KV;
      if (!kv) {
        return new Response(JSON.stringify({ ok: false, error: 'KV_NOT_BOUND' }), { status: 503, headers: CORS });
      }
      if (request.method === 'GET') {
        const raw = await kv.get('mirante_amay_master_db', 'text');
        return new Response(raw || JSON.stringify({ ok: true, empty: true, updatedAt: 0 }), { status: 200, headers: CORS });
      }
      if (request.method === 'POST') {
        const body = await request.json();
        const updatedAt = Number(body.updatedAt) || Date.now();
        await kv.put('mirante_amay_master_db', JSON.stringify({ ok: true, updatedAt, db: body.db }));
        return new Response(JSON.stringify({ ok: true, updatedAt }), { status: 200, headers: CORS });
      }
      return new Response(JSON.stringify({ ok: false, error: 'METHOD_NOT_ALLOWED' }), { status: 405, headers: CORS });
    }

    return env.ASSETS.fetch(request);
  }
};

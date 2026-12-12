const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  const kv = context.env && (context.env.MIRANTE_KV || context.env.MIRANTE_AMAY_KV);
  if (!kv) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'KV_NOT_BOUND',
      message: 'Binding MIRANTE_KV não configurado no projeto Pages.'
    }), { status: 503, headers: CORS_HEADERS });
  }

  try {
    const raw = await kv.get('mirante_amay_master_db', 'text');
    if (!raw) {
      return new Response(JSON.stringify({ ok: true, empty: true, updatedAt: 0 }), {
        status: 200,
        headers: CORS_HEADERS
      });
    }
    return new Response(raw, { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'KV_READ_ERROR',
      message: String(err && err.message ? err.message : err)
    }), { status: 500, headers: CORS_HEADERS });
  }
}

export async function onRequestPost(context) {
  const kv = context.env && (context.env.MIRANTE_KV || context.env.MIRANTE_AMAY_KV);
  if (!kv) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'KV_NOT_BOUND',
      message: 'Binding MIRANTE_KV não configurado no projeto Pages.'
    }), { status: 503, headers: CORS_HEADERS });
  }

  try {
    const body = await context.request.json();
    if (!body || !body.db || typeof body.db !== 'object') {
      return new Response(JSON.stringify({ ok: false, error: 'INVALID_PAYLOAD' }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }
    const updatedAt = Number(body.updatedAt) || Date.now();
    const record = JSON.stringify({
      ok: true,
      updatedAt,
      updatedBy: body.updatedBy || 'mavi',
      db: body.db
    });
    await kv.put('mirante_amay_master_db', record);
    return new Response(JSON.stringify({ ok: true, updatedAt }), {
      status: 200,
      headers: CORS_HEADERS
    });
  } catch (err) {
    return new Response(JSON.stringify({
      ok: false,
      error: 'KV_WRITE_ERROR',
      message: String(err && err.message ? err.message : err)
    }), { status: 500, headers: CORS_HEADERS });
  }
}

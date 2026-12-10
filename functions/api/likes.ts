interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  FINSIVA_LIKES?: KVNamespaceLike;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const LIKES_KEY = 'site_likes';

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function onRequestGet(context: PagesContext): Promise<Response> {
  const kv = context.env?.FINSIVA_LIKES;
  if (!kv) {
    return jsonResponse({ likes: 0, persistent: false });
  }
  const raw = await kv.get(LIKES_KEY);
  const parsed = Number.parseInt(raw || '0', 10);
  const likes = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  return jsonResponse({ likes, persistent: true });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const kv = context.env?.FINSIVA_LIKES;
  if (!kv) {
    return jsonResponse({ likes: 0, persistent: false }, 503);
  }
  const raw = await kv.get(LIKES_KEY);
  const current = Number.parseInt(raw || '0', 10);
  const next = (Number.isFinite(current) && current >= 0 ? current : 0) + 1;
  await kv.put(LIKES_KEY, String(next));
  return jsonResponse({ likes: next, persistent: true });
}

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
const HOURLY_EPOCH_MS = 1796926380000; // 2026-12-10T18:13:00.000Z
const ONE_HOUR_MS = 3600000;

function getHourlyState(now = Date.now()): { autoLikes: number; nextTickInMs: number } {
  const elapsed = Math.max(0, now - HOURLY_EPOCH_MS);
  const autoLikes = Math.floor(elapsed / ONE_HOUR_MS);
  const nextTickInMs = ONE_HOUR_MS - (elapsed % ONE_HOUR_MS);
  return { autoLikes, nextTickInMs };
}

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
  const { autoLikes, nextTickInMs } = getHourlyState();
  if (!kv) {
    return jsonResponse({ likes: autoLikes, userLikes: 0, autoLikes, nextTickInMs, persistent: false });
  }
  const raw = await kv.get(LIKES_KEY);
  const parsed = Number.parseInt(raw || '0', 10);
  const userLikes = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  return jsonResponse({
    likes: userLikes + autoLikes,
    userLikes,
    autoLikes,
    nextTickInMs,
    persistent: true,
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const kv = context.env?.FINSIVA_LIKES;
  const { autoLikes, nextTickInMs } = getHourlyState();
  if (!kv) {
    return jsonResponse({ likes: autoLikes, userLikes: 0, autoLikes, nextTickInMs, persistent: false }, 503);
  }
  const raw = await kv.get(LIKES_KEY);
  const current = Number.parseInt(raw || '0', 10);
  const userLikes = (Number.isFinite(current) && current >= 0 ? current : 0) + 1;
  await kv.put(LIKES_KEY, String(userLikes));
  return jsonResponse({
    likes: userLikes + autoLikes,
    userLikes,
    autoLikes,
    nextTickInMs,
    persistent: true,
  });
}

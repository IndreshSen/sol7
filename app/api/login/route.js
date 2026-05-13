const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://127.0.0.1:5000';

const LOGIN_PATHS = [
  '/api/login',
  '/auth/signin',
  '/auth/login',
  '/user/login',
  '/users/login',
  '/signin',
  '/login',
];

/** Merge nested `data` / `payload` so the client sees `token`, `user`, etc. at top level. */
function flattenAuthBody(raw) {
  if (!raw || typeof raw !== 'object') {
    return raw;
  }
  const inner = raw.data ?? raw.payload ?? raw.result;
  if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
    return { ...raw, ...inner };
  }
  return raw;
}

async function readUpstreamJson(response) {
  const text = await response.text();
  if (!text?.trim()) {
    return {};
  }
  try {
    return JSON.parse(text);
  } catch {
    return { message: text.slice(0, 200) };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const email = (body?.email || '').trim();
    const password = body?.password || '';

    if (!email || !password) {
      return Response.json(
        { message: 'email and password are required.' },
        { status: 400 }
      );
    }

    // Many backends accept `username` for email-style logins.
    const payload = { email, password, username: email };

    for (const path of LOGIN_PATHS) {
      try {
        const upstreamResponse = await fetch(`${BACKEND_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        const upstreamData = await readUpstreamJson(upstreamResponse);

        if (upstreamResponse.ok) {
          return Response.json(flattenAuthBody(upstreamData), { status: 200 });
        }

        // Wrong route on the same server — try the next candidate.
        if (upstreamResponse.status === 404 || upstreamResponse.status === 405) {
          continue;
        }

        return Response.json(flattenAuthBody(upstreamData), {
          status: upstreamResponse.status,
        });
      } catch {
        // Try next fallback path.
      }
    }

    return Response.json(
      { message: `Could not reach backend at ${BACKEND_BASE_URL}.` },
      { status: 502 }
    );
  } catch {
    return Response.json(
      { message: 'Invalid request body.' },
      { status: 400 }
    );
  }
}

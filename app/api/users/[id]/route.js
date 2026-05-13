const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://127.0.0.1:5000';

function userPaths(id, suffix = '') {
  const safe = encodeURIComponent(String(id));
  return [
    `/api/users/${safe}${suffix}`,
    `/users/${safe}${suffix}`,
    `/api/user/${safe}${suffix}`,
  ];
}

async function readJsonSafe(response) {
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

function forwardAuth(request) {
  const headers = {};
  const auth = request.headers.get('authorization');
  if (auth) {
    headers.Authorization = auth;
  }
  return headers;
}

export async function GET(request, { params }) {
  const { id } = await params;

  if (!id || String(id).trim() === '') {
    return Response.json({ message: 'User id is required.' }, { status: 400 });
  }

  const authHeaders = forwardAuth(request);

  for (const path of userPaths(id)) {
    try {
      const upstream = await fetch(`${BACKEND_BASE_URL}${path}`, {
        method: 'GET',
        headers: { ...authHeaders },
      });

      const data = await readJsonSafe(upstream);

      if (upstream.ok) {
        return Response.json(data, { status: 200 });
      }

      if (upstream.status !== 404 && upstream.status !== 405) {
        return Response.json(data, { status: upstream.status });
      }
    } catch {
      // try next path
    }
  }

  return Response.json(
    { message: `Could not reach backend at ${BACKEND_BASE_URL}.` },
    { status: 502 }
  );
}

export async function PATCH(request, { params }) {
  const { id } = await params;

  if (!id || String(id).trim() === '') {
    return Response.json({ message: 'User id is required.' }, { status: 400 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: 'Invalid JSON body.' }, { status: 400 });
  }

  const authHeaders = forwardAuth(request);

  for (const path of userPaths(id)) {
    try {
      const upstream = await fetch(`${BACKEND_BASE_URL}${path}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify(body),
      });

      const data = await readJsonSafe(upstream);

      if (upstream.ok) {
        return Response.json(data, { status: 200 });
      }

      if (upstream.status !== 404 && upstream.status !== 405) {
        return Response.json(data, { status: upstream.status });
      }
    } catch {
      // try PUT for backends that use PUT instead of PATCH
    }
  }

  for (const path of userPaths(id)) {
    try {
      const upstream = await fetch(`${BACKEND_BASE_URL}${path}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders,
        },
        body: JSON.stringify(body),
      });

      const data = await readJsonSafe(upstream);

      if (upstream.ok) {
        return Response.json(data, { status: 200 });
      }

      if (upstream.status !== 404 && upstream.status !== 405) {
        return Response.json(data, { status: upstream.status });
      }
    } catch {
      // next
    }
  }

  return Response.json(
    { message: `Could not reach backend at ${BACKEND_BASE_URL}.` },
    { status: 502 }
  );
}

export async function PUT(request, { params }) {
  const { id } = await params;

  if (!id || String(id).trim() === '') {
    return Response.json({ message: 'User id is required.' }, { status: 400 });
  }

  const authHeaders = forwardAuth(request);
  const contentType = request.headers.get('content-type');
  
  // Read body as ArrayBuffer to allow multiple retry attempts if needed
  let bodyBuffer;
  try {
    bodyBuffer = await request.arrayBuffer();
  } catch {
    bodyBuffer = null;
  }

  for (const path of userPaths(id)) {
    try {
      const headers = { ...authHeaders };
      if (contentType) {
        headers['Content-Type'] = contentType;
      }

      const upstream = await fetch(`${BACKEND_BASE_URL}${path}`, {
        method: 'PUT',
        headers,
        body: bodyBuffer,
      });

      const data = await readJsonSafe(upstream);

      if (upstream.ok) {
        return Response.json(data, { status: 200 });
      }

      if (upstream.status !== 404 && upstream.status !== 405) {
        return Response.json(data, { status: upstream.status });
      }
    } catch (err) {
      // try next path
    }
  }

  return Response.json(
    { message: `Could not reach backend at ${BACKEND_BASE_URL}.` },
    { status: 502 }
  );
}

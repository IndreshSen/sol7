const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://127.0.0.1:5000';

const OTP_PATHS = [
  '/api/send-otp',
  '/api/signup/send-otp',
  '/send-otp',
  '/auth/send-otp',
  '/signup/send-otp',
];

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
    const name =
      (body?.name || body?.fullName || body?.full_name || '').trim();
    const email = (body?.email || '').trim();
    const password = body?.password || '';

    if (!name || !email || !password) {
      return Response.json(
        { message: 'name, email, and password are required.' },
        { status: 400 }
      );
    }

    const upstreamBody = {
      name,
      fullName: name,
      full_name: name,
      email,
      password,
    };

    for (const path of OTP_PATHS) {
      try {
        const upstreamResponse = await fetch(`${BACKEND_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(upstreamBody),
        });

        const upstreamData = await readUpstreamJson(upstreamResponse);

        if (upstreamResponse.ok) {
          return Response.json(
            {
              message: upstreamData?.message || 'OTP sent successfully.',
              data: upstreamData,
            },
            { status: 200 }
          );
        }

        if (upstreamResponse.status === 404 || upstreamResponse.status === 405) {
          continue;
        }

        return Response.json(
          {
            message:
              upstreamData?.message ||
              upstreamData?.error ||
              'Backend rejected OTP request.',
            data: upstreamData,
          },
          { status: upstreamResponse.status }
        );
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

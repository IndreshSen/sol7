const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://127.0.0.1:5000';

const REGISTER_PATHS = [
  '/api/register',
  '/api/signup/verify',
  '/api/signup/complete',
  '/register',
  '/auth/signup',
  '/signup',
  '/user/register',
  '/users/register',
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
    const otp = String(body?.otp || body?.code || '').trim();

    if (!name || !email || !password || !otp) {
      return Response.json(
        { message: 'name, email, password, and otp are required.' },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(otp)) {
      return Response.json(
        { message: 'OTP must be a 6 digit code.' },
        { status: 400 }
      );
    }

    const upstreamBody = {
      name,
      fullName: name,
      full_name: name,
      email,
      password,
      otp,
      code: otp,
    };

    for (const path of REGISTER_PATHS) {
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
              message: upstreamData?.message || 'Registration successful.',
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
              'Registration failed.',
            data: upstreamData,
          },
          { status: upstreamResponse.status }
        );
      } catch {
        // Try next fallback route.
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

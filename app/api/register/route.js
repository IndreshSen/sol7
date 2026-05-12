const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://192.168.29.45:5000';

const REGISTER_PATHS = ['/api/register', '/register', '/auth/signup', '/signup'];

export async function POST(request) {
  try {
    const body = await request.json();
    const name = (body?.name || '').trim();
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

    for (const path of REGISTER_PATHS) {
      try {
        const upstreamResponse = await fetch(`${BACKEND_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, otp, code: otp }),
        });

        let upstreamData = {};
        try {
          upstreamData = await upstreamResponse.json();
        } catch {
          upstreamData = {};
        }

        if (upstreamResponse.ok) {
          return Response.json(
            {
              message: upstreamData?.message || 'Registration successful.',
              data: upstreamData,
            },
            { status: 200 }
          );
        }

        if (upstreamResponse.status !== 404) {
          return Response.json(
            {
              message: upstreamData?.message || 'Registration failed.',
              data: upstreamData,
            },
            { status: upstreamResponse.status }
          );
        }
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

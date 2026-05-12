const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://192.168.29.45:5000';

const OTP_PATHS = ['/api/send-otp', '/send-otp'];

export async function POST(request) {
  try {
    const body = await request.json();
    const name = (body?.name || '').trim();
    const email = (body?.email || '').trim();
    const password = body?.password || '';

    if (!name || !email || !password) {
      return Response.json(
        { message: 'name, email, and password are required.' },
        { status: 400 }
      );
    }

    for (const path of OTP_PATHS) {
      try {
        const upstreamResponse = await fetch(`${BACKEND_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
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
              message: upstreamData?.message || 'OTP sent successfully.',
              data: upstreamData,
            },
            { status: 200 }
          );
        }

        if (upstreamResponse.status !== 404) {
          return Response.json(
            {
              message:
                upstreamData?.message || 'Backend rejected OTP request.',
              data: upstreamData,
            },
            { status: upstreamResponse.status }
          );
        }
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

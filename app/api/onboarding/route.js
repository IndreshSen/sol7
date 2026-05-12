const BACKEND_BASE_URL = process.env.BACKEND_BASE_URL || 'http://192.168.29.45:5000';

const ONBOARDING_PATHS = ['/api/onboarding', '/onboarding'];

export async function POST(request) {
  try {
    const rawBody = await request.text();
    let parsedBody = rawBody;
    try {
      parsedBody = JSON.parse(rawBody);
    } catch {
      parsedBody = rawBody;
    }
    const body = typeof parsedBody === 'object' && parsedBody !== null ? parsedBody : {};
    const exam =
      typeof parsedBody === 'string'
        ? parsedBody.trim()
        : String(body?.targetExam || body?.exam || body?.selectedExam || '').trim();

    const normalizedPayload = {
      userId: String(body?.userId || body?.user_id || '').trim(),
      class: String(body?.class || '').trim() || exam || null,
      subjects: body?.subjects ?? '',
      targetExam: exam || null,
    };

    if (!normalizedPayload.userId) {
      return Response.json(
        { message: 'userId is required.' },
        { status: 400 }
      );
    }

    for (const path of ONBOARDING_PATHS) {
      try {
        const upstreamResponse = await fetch(`${BACKEND_BASE_URL}${path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(normalizedPayload),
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
              message: upstreamData?.message || 'Onboarding saved.',
              data: upstreamData,
            },
            { status: 200 }
          );
        }

        if (upstreamResponse.status !== 404) {
          return Response.json(
            {
              message: upstreamData?.message || 'Onboarding request failed.',
              data: upstreamData,
            },
            { status: upstreamResponse.status }
          );
        }
      } catch {
        // Try fallback path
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

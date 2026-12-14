interface PagesContext {
  request: Request;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(payload: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const body = (await context.request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

    if (!email || !EMAIL_RE.test(email)) {
      return jsonResponse(
        { error: 'Please enter a valid email address.' },
        400,
      );
    }

    return jsonResponse(
      {
        ok: true,
        alreadySubscribed: false,
        message:
          'Subscribed — your first growth & engineering teardown arrives next month.',
      },
      201,
    );
  } catch {
    return jsonResponse(
      { error: 'Unable to subscribe right now. Please try again.' },
      500,
    );
  }
}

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

function generateReferenceId(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `STL-${digits}`;
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const body = (await context.request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email =
      typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const type =
      body.type === 'discovery_call' || body.type === 'project_brief'
        ? body.type
        : 'project_brief';

    if (!name || name.length < 2) {
      return jsonResponse(
        { error: 'Please enter your name (at least 2 characters).' },
        400,
      );
    }

    if (!email || !EMAIL_RE.test(email)) {
      return jsonResponse(
        { error: 'Please provide a valid work email address.' },
        400,
      );
    }

    const referenceId = generateReferenceId();
    const createdAt = new Date().toISOString();

    return jsonResponse(
      {
        ok: true,
        referenceId,
        createdAt,
        message:
          type === 'discovery_call'
            ? 'Discovery call request confirmed. Expect a calendar invite within one working day.'
            : 'Project brief received. We will reply with a written scope and estimate within one working day.',
      },
      201,
    );
  } catch {
    return jsonResponse(
      { error: 'Unable to submit your request right now. Please try again.' },
      500,
    );
  }
}

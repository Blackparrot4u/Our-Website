export async function onRequestGet(): Promise<Response> {
  return new Response(
    JSON.stringify({ ok: true, service: 'sherin-tech-lab', runtime: 'cloudflare-pages' }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Cache-Control': 'no-store',
      },
    },
  );
}

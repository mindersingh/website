// Serves the videos of /new-york-kathak-festival in parts. Pages answers a request for part of a file with all of it, and Safari
// doesn't play a video from a server that does that. The page asks here for the Homestages teasers and the Taal Series.
export async function onRequestGet({ request, env, params }) {
  const file = await env.ASSETS.fetch(new URL(`/new-york-kathak-festival/${params.name}`, request.url));
  if (!file.ok || !file.headers.get('content-type')?.startsWith('video/')) return new Response('Not found', { status: 404 });
  const headers = new Headers({ 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'cache-control': 'public, max-age=3600' });
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') ?? '');
  if (!range || (!range[1] && !range[2])) return new Response(file.body, { headers });

  const bytes = await file.arrayBuffer();
  const size = bytes.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0);
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
  headers.set('content-range', `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}

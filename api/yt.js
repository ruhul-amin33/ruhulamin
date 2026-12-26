// Vercel env: COBALT_URL (your cobalt instance), COBALT_API_KEY
const QUALITY = ['144', '360', '480', '720', '1080', '1440', '2160'];
const YT = /^https:\/\/(?:(?:www\.|m\.|music\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})(?![\w-])/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.COBALT_URL) return res.status(503).json({ error: 'Downloader is not set up yet.' });
  try {
    const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const id = String(b.url || '').trim().match(YT)?.[1];
    if (!id) return res.status(400).json({ error: 'That is not a YouTube video link.' });
    const headers = { Accept: 'application/json', 'Content-Type': 'application/json' };
    if (process.env.COBALT_API_KEY) headers.Authorization = `Api-Key ${process.env.COBALT_API_KEY}`;
    const r = await fetch(process.env.COBALT_URL, {
      method: 'POST', headers, signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        url: `https://www.youtube.com/watch?v=${id}`,
        videoQuality: QUALITY.includes(b.quality) ? b.quality : '720',
        // above 1080p YouTube has no h264
        youtubeVideoCodec: Number(b.quality) > 1080 ? 'vp9' : 'h264',
        downloadMode: b.quality === 'audio' ? 'audio' : 'auto'
      })
    });
    const d = await r.json();
    if (d.status === 'tunnel' || d.status === 'redirect') return res.status(200).json({ url: d.url, filename: d.filename });
    console.error(d);
    return res.status(502).json({ error: 'Could not fetch this video. Try another quality or link.' });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: 'Download server did not respond. Try again shortly.' });
  }
}

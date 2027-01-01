export default async function handler(req, res) {
  try {
    const upstream = await fetch('https://models.vinish.dev/people/casual-man.glb');
    if (!upstream.ok) return res.status(upstream.status).send('Model indisponible');
    const bytes = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'model/gltf-binary');
    res.setHeader('Content-Length', String(bytes.length));
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
    res.status(200).send(bytes);
  } catch (error) {
    res.status(502).send('Impossible de charger le modèle 3D');
  }
}
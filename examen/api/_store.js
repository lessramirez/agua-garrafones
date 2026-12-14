// Almacenamiento en Upstash Redis (se conecta desde Vercel > Storage).
// Vercel crea solas las variables KV_REST_API_URL y KV_REST_API_TOKEN.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'examen:respuestas';
const mem = new Map(); // solo para pruebas locales

async function cmd(args) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

function noDb() {
  if (!URL_ && process.env.VERCEL) {
    throw new Error('Falta conectar la base de datos: en Vercel ve a Storage, agrega Upstash Redis y conéctala a este proyecto.');
  }
  return !URL_;
}

async function get(id) {
  if (noDb()) return mem.get(id) || null;
  const v = await cmd(['HGET', KEY, id]);
  return v ? JSON.parse(v) : null;
}
async function put(id, obj) {
  if (noDb()) { mem.set(id, obj); return; }
  await cmd(['HSET', KEY, id, JSON.stringify(obj)]);
}
async function all() {
  if (noDb()) return [...mem.values()];
  const flat = (await cmd(['HGETALL', KEY])) || [];
  const out = [];
  for (let i = 1; i < flat.length; i += 2) out.push(JSON.parse(flat[i]));
  return out;
}
async function del(id) {
  if (noDb()) { mem.delete(id); return; }
  await cmd(['HDEL', KEY, id]);
}

module.exports = { get, put, all, del };

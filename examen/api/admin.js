// Panel de la maestra. Protegido con la variable de entorno ADMIN_PASSWORD.
const { publicExam, EXAM, grade } = require('./_exam');
const store = require('./_store');

function authorized(req) {
  const pass = process.env.ADMIN_PASSWORD;
  return pass && req.headers['x-admin-password'] === pass;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Falta configurar ADMIN_PASSWORD en Vercel (Settings > Environment Variables).' });
  }
  if (!authorized(req)) return res.status(401).json({ error: 'Contraseña incorrecta' });
  try {
    if (req.method === 'GET') {
      const subs = (await store.all()).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      return res.status(200).json({
        exam: EXAM, // con respuestas y criterios: solo la maestra lo ve
        submissions: subs.map((s) => ({ ...s, grade: grade(s) })),
      });
    }
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const sub = await store.get(String(body.id || ''));
      if (!sub) return res.status(404).json({ error: 'No encontrado' });

      if (body.action === 'delete') { await store.del(sub.id); return res.status(200).json({ ok: true }); }
      if (body.action === 'reopen') { sub.final = false; sub.submittedAt = null; }
      if (body.action === 'grade') {
        for (const [k, v] of Object.entries(body.manual || {})) {
          if (v === null || v === '') delete sub.manual[k];
          else { const n = Number(v); if (n >= 0 && n <= 1) sub.manual[k] = n; }
        }
        for (const [k, v] of Object.entries(body.comments || {})) sub.comments[k] = String(v).slice(0, 1000);
      }
      await store.put(sub.id, sub);
      return res.status(200).json({ ok: true, submission: { ...sub, grade: grade(sub) } });
    }
    res.status(405).json({ error: 'Método no permitido' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

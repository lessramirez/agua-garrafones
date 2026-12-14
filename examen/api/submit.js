// Guarda el avance de la alumna (cada pocos segundos) y la entrega final.
const { ALL_QUESTIONS } = require('./_exam');
const store = require('./_store');

const IDS = new Set(ALL_QUESTIONS.map((q) => q.id));

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      // La alumna recupera su avance (por ejemplo, si cambió de navegador no aplica; mismo navegador sí).
      const id = String(req.query.id || '');
      const sub = id ? await store.get(id) : null;
      if (!sub) return res.status(404).json({ error: 'No encontrado' });
      return res.status(200).json({ name: sub.name, answers: sub.answers, final: sub.final, startedAt: sub.startedAt });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });

    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const id = String(body.id || '');
    if (!/^[a-z0-9]{12,40}$/i.test(id)) return res.status(400).json({ error: 'Identificador inválido' });

    const name = String(body.name || '').trim().slice(0, 120);
    const answers = {};
    for (const [k, v] of Object.entries(body.answers || {})) {
      if (IDS.has(k)) answers[k] = String(v).slice(0, 4000);
    }

    const now = Date.now();
    const prev = await store.get(id);
    if (prev && prev.final) return res.status(409).json({ error: 'Este examen ya fue entregado.' });
    if (body.final && !name) return res.status(400).json({ error: 'Escribe tu nombre completo.' });

    const sub = {
      id, name, answers,
      startedAt: prev?.startedAt || Number(body.startedAt) || now,
      updatedAt: now,
      final: !!body.final,
      submittedAt: body.final ? now : null,
      manual: prev?.manual || {},
      comments: prev?.comments || {},
    };
    await store.put(id, sub);
    res.status(200).json({ ok: true, final: sub.final });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

module.exports = async (req, res) => {
  const p = String(req.query.p || '');
  if (!/^\/verses\/nvi\/(sl|pv)\/(random|\d{1,3})$/.test(p)) {
    return res.status(400).json({ error: 'pedido invalido' });
  }
  const h = { Accept: 'application/json' };
  const tk = process.env.ABIBLIA_TOKEN || req.headers['x-token'];
  if (tk) h.Authorization = 'Bearer ' + tk;
  try {
    const r = await fetch('https://www.abibliadigital.com.br/api' + p, { headers: h });
    const t = await r.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (r.ok) res.setHeader('Cache-Control', 's-maxage=3600');
    return res.status(r.status).send(t);
  } catch (e) {
    return res.status(502).json({ error: 'servico fora do ar' });
  }
};

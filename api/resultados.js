// Devolve todas as respostas para a página /resultados. Protegido pela senha SENHA_RESULTADOS.
const db = require('./_db.js');

module.exports = async (req, res) => {
  const senha = process.env.SENHA_RESULTADOS;
  if (!senha) return res.status(503).json({ erro: 'Crie a variável SENHA_RESULTADOS na Vercel (Settings > Environment Variables) e publique de novo.' });
  if (req.headers['x-senha'] !== senha) return res.status(401).json({ erro: 'Senha incorreta.' });
  try {
    const sql = await db.banco();
    const linhas = await sql`SELECT criado_em, dados FROM respostas ORDER BY id`;
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ respostas: linhas.map((l) => ({ quando: l.criado_em, ...(typeof l.dados === 'string' ? JSON.parse(l.dados) : l.dados) })) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erro: 'Não foi possível ler o banco agora.' });
  }
};

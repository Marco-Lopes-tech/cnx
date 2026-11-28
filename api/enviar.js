// Recebe uma resposta da pesquisa e grava no banco. Não guarda IP nem nada que identifique a pessoa.
const CNX = require('../perguntas.js');
const db = require('./_db.js');

function limpar(entrada) {
  if (!entrada || typeof entrada !== 'object') return { erro: 'Respostas inválidas.' };
  const saida = {};
  for (const p of CNX.perguntas) {
    let v = entrada[p.id];
    const vazio = v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
    if (vazio) {
      if (p.obrigatoria) return { erro: 'Falta responder: ' + p.titulo };
      continue;
    }
    if (p.tipo === 'escolha') {
      if (!p.opcoes.includes(v)) return { erro: 'Opção inválida em: ' + p.titulo };
    } else if (p.tipo === 'caixas') {
      if (!Array.isArray(v)) return { erro: 'Resposta inválida em: ' + p.titulo };
      v = [...new Set(v)];
      if (v.some((x) => !p.opcoes.includes(x))) return { erro: 'Opção inválida em: ' + p.titulo };
      if (p.maximo && v.length > p.maximo) return { erro: 'Marque no máximo ' + p.maximo + ' em: ' + p.titulo };
    } else if (p.tipo === 'escala') {
      v = Number(v);
      if (!Number.isInteger(v) || v < p.de || v > p.ate) return { erro: 'Nota inválida em: ' + p.titulo };
    } else {
      v = String(v).trim().slice(0, p.tipo === 'paragrafo' ? 3000 : 500);
      if (!v) { if (p.obrigatoria) return { erro: 'Falta responder: ' + p.titulo }; continue; }
    }
    saida[p.id] = v;
  }
  return { dados: saida };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ erro: 'Use POST.' });
  let corpo = req.body;
  if (typeof corpo === 'string') { try { corpo = JSON.parse(corpo); } catch (e) { corpo = null; } }
  const r = limpar(corpo && corpo.respostas);
  if (r.erro) return res.status(400).json({ erro: r.erro });
  try {
    const sql = await db.banco();
    await sql`INSERT INTO respostas (dados) VALUES (${JSON.stringify(r.dados)}::jsonb)`;
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ erro: 'Não foi possível gravar agora.' });
  }
};
module.exports.limpar = limpar;

// Conexão com o banco Neon Postgres (criado pela aba Storage da Vercel).
const { neon } = require('@neondatabase/serverless');

let sql = null;
let pronto = null;

function banco() {
  if (!sql) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw new Error('Banco não conectado: crie o Neon na aba Storage do projeto na Vercel.');
    sql = neon(url);
  }
  // Cria a tabela sozinho na primeira vez.
  if (!pronto) {
    pronto = sql`CREATE TABLE IF NOT EXISTS respostas (
      id SERIAL PRIMARY KEY,
      criado_em TIMESTAMPTZ NOT NULL DEFAULT now(),
      dados JSONB NOT NULL
    )`.catch((e) => { pronto = null; throw e; });
  }
  return pronto.then(() => sql);
}

module.exports = { banco, _definir: (s) => { sql = s; pronto = null; } };

# Pesquisa do CNX Day na Vercel: como publicar (cerca de 10 minutos)

Mesmas 15 perguntas (mais "Em caso de graduação, qual?"), mesmo visual de uma pergunta por tela.
Sem aviso do Google e sem login: abre em qualquer celular, inclusive iPhone/Safari.
As respostas vão para um banco Neon criado dentro da própria Vercel. É anônimo: não guarda nome, e-mail nem IP.

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `index.html` | A pesquisa (o que o público abre) |
| `resultados.html` | Painel com gráficos e botão para baixar a planilha (CSV). Protegido por senha |
| `perguntas.js` | As perguntas. Para mudar um texto ou opção, é só aqui |
| `api/enviar.js`, `api/resultados.js`, `api/_db.js` | Gravam e leem as respostas no banco |
| `package.json`, `package-lock.json`, `vercel.json` | Configuração (não precisa mexer) |

## Passo 1: colocar os arquivos no GitHub

A Vercel publica a partir de um repositório do GitHub.

1. Em github.com, clique em **New repository**. Nome: `cnx`. Pode ser **Private**. Não marque nada mais. Clique em **Create repository**.
2. Jeito mais fácil: me diga no chat que criou, e eu envio os arquivos para lá.
   Ou, se preferir fazer sozinho: na página do repositório, clique em **uploading an existing file**, arraste todos os arquivos **e a pasta `api`** juntos, e clique em **Commit changes**.

## Passo 2: criar o projeto na Vercel

1. Em vercel.com, entre com a sua conta do GitHub.
2. **Add New… > Project**. Na lista, ache `cnx` e clique em **Import**.
   (Se não aparecer, clique em "Adjust GitHub App Permissions" e libere esse repositório.)
3. Não mude nenhuma configuração. Clique em **Deploy**. Em 1 minuto aparece o link (algo como `cnx.vercel.app` ou parecido).

## Passo 3: ligar o banco (Neon, grátis)

1. No projeto, abra a aba **Storage** > **Create Database** > escolha **Neon** (Serverless Postgres) > **Continue**.
2. Plano **Free**, região mais próxima (São Paulo / `sa-east-1` se existir, senão Washington). Clique em **Create**.
3. Na tela seguinte, confirme **Connect** ao projeto `cnx` (deixe marcados Production, Preview e Development).

Não precisa copiar chave nem criar tabela: a Vercel passa a conexão sozinha e a tabela é criada na primeira resposta.

## Passo 4: senha do painel de resultados

1. **Settings > Environment Variables**.
2. Key: `SENHA_RESULTADOS`. Value: uma senha sua. Clique em **Save**.

## Passo 5: publicar de novo (para pegar o banco e a senha)

**Deployments** > no primeiro da lista, clique nos **⋯** > **Redeploy** > **Redeploy**.

## Passo 6: testar

1. Abra o link no celular, responda tudo e veja a tela "Valeu".
2. Abra `seu-link.vercel.app/resultados`, digite a senha e confira que a resposta apareceu.
3. Para responder de novo no mesmo celular (teste), abra `seu-link.vercel.app/?nova=1`.
4. Gere o QR code com o link principal.

## Se algo der errado

- **"Não conseguimos enviar"**: o banco não foi conectado (Passo 3) ou faltou o Redeploy (Passo 5).
- **Resultados pedem para criar a variável**: faltou o Passo 4 ou o Redeploy.
- **Apagar as respostas de teste**: Storage > Neon > **Open in Neon** > SQL Editor > `DELETE FROM respostas;` > Run.
- A pesquisa no Google Forms continua funcionando como plano B. As respostas da Vercel ficam separadas das do Forms; no painel dá para baixar em CSV e juntar numa planilha.

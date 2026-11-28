// Perguntas do CNX Day. Para mudar uma pergunta, edite aqui e publique de novo.
// tipo: escolha (1 opção) | caixas (várias, "maximo") | escala | texto (1 linha) | paragrafo (texto longo)
var CNX = {
  descricao: 'Obrigado por viver o CNX Day com a gente! É 100% anônimo.',
  perguntas: [
    { id: 'q1', bloco: 'Bloco 1 — Quem é você', titulo: '1. Você faz parte do…', tipo: 'escolha', obrigatoria: true,
      opcoes: ['VOX', 'EKLEKTOS', 'Outra igreja', 'Vim convidado(a)'] },
    { id: 'q2', bloco: 'Bloco 1 — Quem é você', titulo: '2. Você está no mercado de trabalho?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Sim, CLT ou estágio', 'Sim, autônomo ou empreendendo', 'Não, estou buscando', 'Não, só estudando'] },
    { id: 'graduacao', bloco: 'Bloco 1 — Quem é você', titulo: 'Em caso de graduação, qual?', tipo: 'texto', obrigatoria: false },
    { id: 'q3', bloco: 'Bloco 1 — Quem é você', titulo: '3. Em qual esfera você sente mais chamado? Marque só a principal.', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Igreja', 'Família', 'Governo', 'Educação', 'Mídia', 'Artes e entretenimento', 'Negócios'] },
    { id: 'q4', bloco: 'Bloco 1 — Quem é você', titulo: '4. Qual a sua área de trabalho ou estudo?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Tecnologia', 'Saúde', 'Direito', 'Engenharia', 'Administração e finanças', 'Marketing e comunicação', 'Educação', 'Artes e design', 'Outra'] },
    { id: 'q5', bloco: 'Bloco 2 — Onde você está na trilha', titulo: '5. Você sente clareza sobre o seu propósito profissional?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Sim, total', 'Tenho algumas direções', 'Ainda não'] },
    { id: 'q6', bloco: 'Bloco 2 — Onde você está na trilha', titulo: '6. Você tem metas profissionais claras para 2027?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Sim', 'Em parte', 'Ainda não'] },
    { id: 'q7', bloco: 'Bloco 2 — Onde você está na trilha', titulo: '7. Você enxerga seu trabalho ou estudo como lugar do seu chamado?', tipo: 'escala', obrigatoria: true,
      de: 1, ate: 5, rotuloDe: 'Ainda não', rotuloAte: 'Totalmente' },
    { id: 'q8', bloco: 'Bloco 3 — Sobre o CNX Day', titulo: '8. Que nota você dá para o CNX Day até aqui?', tipo: 'escala', obrigatoria: true,
      de: 1, ate: 5, rotuloDe: 'Fraco', rotuloAte: 'Excelente' },
    { id: 'q9', bloco: 'Bloco 3 — Sobre o CNX Day', titulo: '9. Qual Lab mais te ajudou?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Como iniciar uma empresa segundo os padrões do Reino dos Céus - Israel Vasconcellos',
               'Exercício pratico usando o modelo Canva de négocio - Israel Vasconcellos',
               'Sucessão empresarial, experiencias, legado e Q&A - Ricardo Silva',
               'Personal Branding - Patty Zapani',
               'LinkedIn Session'] },
    { id: 'q10', bloco: 'Bloco 3 — Sobre o CNX Day', titulo: '10. De 0 a 10, quanto você indicaria o CNX a um amigo?', tipo: 'escala', obrigatoria: true,
      de: 0, ate: 10, rotuloDe: 'Não indicaria', rotuloAte: 'Indicaria com certeza' },
    { id: 'q11', bloco: 'Bloco 4 — O que você quer em 2027', titulo: '11. Que formatos você mais quer? Marque até 2.', tipo: 'caixas', obrigatoria: true, maximo: 2,
      opcoes: ['Encontro mensal com tema e dinâmica (Meeting)', 'Sair com algo pronto: currículo, foto, oratória (Lab)', 'Salas por esfera (Tracks)',
               'Grupo da minha profissão (Hub)', 'Visita a uma empresa ou órgão (Experience)', 'Podcast (Studio)'] },
    { id: 'q12', bloco: 'Bloco 4 — O que você quer em 2027', titulo: '12. Você tem interesse em dar continuidade no modelo de negocio do Canvas?', tipo: 'escolha', obrigatoria: true,
      opcoes: ['Sim', 'Talvez', 'Não'] },
    { id: 'q13', bloco: 'Bloco 4 — O que você quer em 2027', titulo: '13. Quais temas você quer aprofundar? Marque até 3.', tipo: 'caixas', obrigatoria: true, maximo: 3,
      opcoes: ['Liderança', 'Posicionamento como cristão no trabalho', 'Desenvolvimento profissional', 'Empreendedorismo', 'Finanças e mordomia',
               'Currículo e LinkedIn', 'Entrevistas', 'Comunicação e oratória', 'Tecnologia e IA'] },
    { id: 'q14', bloco: 'Bloco 4 — O que você quer em 2027', titulo: '14. Contemos seu testemunho do que o Senhor fez hoje no CNX Day', tipo: 'paragrafo', obrigatoria: false },
    { id: 'q15', bloco: 'Bloco 4 — O que você quer em 2027', titulo: '15. Em uma frase: o que faria você não perder o próximo CNX?', tipo: 'texto', obrigatoria: false }
  ]
};
if (typeof module !== 'undefined') module.exports = CNX;

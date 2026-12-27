/* Central de Estudos — Língua Portuguesa › Pontuação. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'port-pontuacao', revisado: '2026-12-26',
  fontes: 'Regras da gramática normativa cobradas em concursos; frases e exemplos próprios',
  resumo: [
    { t: '🚫 Onde a vírgula é proibida', ini: 'a frase na ordem normal é: quem faz, o que faz e com o quê. Esses pedaços se completam. Por isso, não se põe vírgula entre eles.', h: `
      <p>Na ordem direta, <b>não</b> se separa por vírgula:</p>
      <ul><li><b>Sujeito e verbo:</b> “Os fiscais do setor <b>concluíram</b> o trabalho.”</li>
      <li><b>Verbo e complemento:</b> “O chefe informou <b>que o prazo acabou</b>.”</li>
      <li><b>Nome e complemento:</b> “A conclusão <b>da auditoria</b> foi adiada.”</li></ul>
      <p><b>Sujeito longo não muda a regra.</b> Só cabem vírgulas ali <b>em par</b>, para isolar algo no meio: “Os fiscais, <b>porém</b>, concluíram o trabalho.”</p>` },
    { t: '↩️ Termo fora do lugar', ini: 'tempo, lugar e modo costumam vir no fim da frase. Se você traz esse pedaço para o começo ou para o meio, a vírgula avisa a mudança.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>O que veio antes</th><th>Vírgula</th></tr></thead><tbody>
      <tr><td><b>Expressão longa</b></td><td><b>Obrigatória</b></td></tr>
      <tr><td><b>Oração</b> (quando, se, embora…)</td><td><b>Obrigatória</b></td></tr>
      <tr><td><b>Advérbio curto</b></td><td><b>Facultativa</b></td></tr></tbody></table></div>
      <p><b>Exemplos:</b> “Depois de três meses de obras<b>,</b> o prédio reabriu.” “Se o prazo vencer<b>,</b> haverá multa.” “Ontem(<b>,</b>) o prédio reabriu.”</p>
      <p>Na prática das bancas, “longa” costuma ser a expressão de <b>três ou mais palavras</b>.</p>` },
    { t: '🔎 Explicar × restringir', ini: '“os alunos que estudaram passaram”: só uma parte passou. Com vírgulas, “os alunos, que estudaram, passaram”: todos estudaram e todos passaram.', h: `
      <ul><li><b>Com vírgulas:</b> <b>explica</b>. Vale para <b>todos</b> de quem se fala.</li>
      <li><b>Sem vírgulas:</b> <b>restringe</b>. Vale só para <b>uma parte</b>.</li></ul>
      <p>Tirar ou pôr as duas vírgulas mantém a frase correta, mas <b>muda o sentido</b>.</p>
      <p><b>Também ficam isolados:</b></p>
      <ul><li><b>Aposto explicativo:</b> “Brasília, <b>capital do país</b>, sediou o evento.”</li>
      <li><b>Vocativo</b> (chamamento): “<b>Senhores</b>, a sessão vai começar.”</li></ul>` },
    { t: '🔗 Vírgula e conectivos', ini: 'antes de “mas”, a vírgula aparece quase sempre. Antes de “e”, ela só é comum quando muda quem faz a ação.', h: `
      <ul><li><b>Mas, porém, portanto:</b> vírgula <b>antes</b> da oração. “Estudou<b>, mas</b> faltou à prova.”</li>
      <li><b>Porém e portanto no meio da oração:</b> entre <b>duas</b> vírgulas. “O sistema<b>, porém,</b> continuou aberto.”</li>
      <li><b>“E” com sujeitos diferentes:</b> a vírgula é <b>aceita</b>. “O chefe assinou<b>, e</b> a secretária enviou.”</li>
      <li><b>“E” com o mesmo sujeito:</b> em regra, <b>sem</b> vírgula. “O fiscal analisou <b>e</b> arquivou o processo.”</li></ul>` },
    { t: '✒️ Dois-pontos, travessão e outros', ini: 'cada sinal dá um aviso. Dois-pontos dizem “lá vem”. Travessões e parênteses dizem “isto é um comentário”.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sinal</th><th>Para que serve</th></tr></thead><tbody>
      <tr><td><b>Dois-pontos</b></td><td>Anunciar lista, explicação ou fala</td></tr>
      <tr><td><b>Dois travessões</b></td><td>Isolar um trecho intercalado</td></tr>
      <tr><td><b>Parênteses</b></td><td>Isolar um comentário</td></tr>
      <tr><td><b>Ponto e vírgula</b></td><td>Separar partes que já têm vírgula ou orações longas</td></tr></tbody></table></div>
      <p>Num trecho intercalado, <b>vírgulas, travessões e parênteses</b> costumam ser trocáveis, sempre <b>em par</b>.</p>
      <p><b>Exemplo:</b> “O relatório – concluído em março – apontou falhas.”</p>` }
  ],
  bizus: ['Entre sujeito e verbo, ou nenhuma vírgula ou duas.', 'Começou com “quando” ou “se”? Procure a vírgula.', 'Com vírgula, todos. Sem vírgula, só alguns.', 'PORÉM no meio da frase anda com duas vírgulas.', 'Dois-pontos anunciam; travessões isolam.'],
  jogos: [
    { id: 'vg-j1', tipo: 'separa', t: 'A vírgula está certa?', op: ['Certa', 'Errada'], itens: [
      { q: 'Os alunos da turma, chegaram cedo.', r: 1, e: 'Separou sujeito e verbo.' }, { q: 'Os alunos, porém, chegaram cedo.', r: 0, e: 'O par isola “porém”.' }, { q: 'Ele disse, que viria.', r: 1, e: 'Separou o verbo do complemento.' }] },
    { id: 'vg-j2', tipo: 'separa', t: 'A vírgula é…', op: ['Obrigatória', 'Facultativa'], itens: [
      { q: 'Quando choveu, a rua alagou.', r: 0, e: 'Oração antes da principal.' }, { q: 'Hoje, a rua alagou.', r: 1, e: 'Advérbio curto.' }, { q: 'Depois de dois dias de chuva, a rua alagou.', r: 0, e: 'Expressão longa.' }] },
    { id: 'vg-j3', tipo: 'liga', t: 'O que o trecho faz?', op: ['Explica', 'Restringe', 'Chama alguém'], itens: [
      { q: 'Os fiscais, que viajaram, voltaram.', r: 0, e: 'Com vírgulas: todos viajaram.' }, { q: 'Os fiscais que viajaram voltaram.', r: 1, e: 'Sem vírgulas: só os que viajaram.' }, { q: 'Fiscais, voltem ao setor.', r: 2, e: 'É vocativo.' }] },
    { id: 'vg-j4', tipo: 'separa', t: 'A pontuação está certa?', op: ['Certa', 'Errada'], itens: [
      { q: 'Estudou, mas faltou.', r: 0, e: 'Vírgula antes de “mas”.' }, { q: 'O prazo, porém acabou.', r: 1, e: 'Faltou a segunda vírgula.' }, { q: 'Ana, e Bia saíram.', r: 1, e: 'O “e” liga dois núcleos do mesmo sujeito.' }] },
    { id: 'vg-j5', tipo: 'liga', t: 'O que os dois-pontos anunciam?', op: ['Lista', 'Explicação', 'Fala'], itens: [
      { q: 'Levou três itens: lápis, papel e régua.', r: 0, e: 'São os itens.' }, { q: 'Não veio: estava doente.', r: 1, e: 'Equivale a “pois”.' }, { q: 'Ele pediu: “Fique aqui.”', r: 2, e: 'São as palavras dele.' }] }
  ],
  lei: [],
  subs: [['proib', 'Onde a vírgula é proibida'], ['adv', 'Termo fora do lugar'], ['expl', 'Explicar × restringir'], ['con', 'Vírgula e conectivos'], ['out', 'Dois-pontos, travessão e outros']],
  tec: [],
  cards: [
    { id: 'vg-c1', f: 'Que termos <b>não</b> se separam por vírgula?', v: '• Sujeito e verbo<br>• Verbo e complemento' },
    { id: 'vg-c2', f: 'Oração ou expressão longa no começo da frase?', v: 'Vírgula <b>obrigatória</b>.' },
    { id: 'vg-c3', f: 'Advérbio curto no começo da frase?', v: 'Vírgula <b>facultativa</b>.' },
    { id: 'vg-c4', f: '“Os fiscais, <b>que viajaram</b>, voltaram”: quantos viajaram?', v: '<b>Todos</b>. A oração explica.' },
    { id: 'vg-c5', f: '“Os fiscais <b>que viajaram</b> voltaram”: quem voltou?', v: '<b>Só os que viajaram</b>. A oração restringe.' },
    { id: 'vg-c6', f: 'Aposto explicativo × vocativo?', v: '• Aposto: <b>explica</b><br>• Vocativo: <b>chama</b><br>Os dois ficam isolados.' },
    { id: 'vg-c7', f: 'Vírgula antes de “e”: quando é aceita?', v: 'Quando os <b>sujeitos são diferentes</b>.' },
    { id: 'vg-c8', f: '“Porém” no meio da oração?', v: 'Entre <b>duas vírgulas</b>.' },
    { id: 'vg-c9', f: 'O que os dois-pontos anunciam?', v: 'Lista, explicação ou fala.' },
    { id: 'vg-c10', f: 'O que pode substituir dois travessões?', v: 'Duas <b>vírgulas</b> ou <b>parênteses</b>.' },
    { id: 'vg-c11', f: 'Para que serve o ponto e vírgula numa lista?', v: 'Separar itens que <b>já têm vírgula</b>.' }
  ],
  questoes: [
    { id: 'vg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'proib', d: 1, k: 'vg-c1', pg: 'r', q: 'Está correta a pontuação em “Os documentos enviados pela empresa, comprovam o pagamento”.', gab: 'E', x: ['empresa, comprovam', 'empresa comprovam'], com: '<b>O correto seria:</b> retirar a vírgula. O sujeito é “os documentos enviados pela empresa”, e não se separa <b>sujeito e verbo</b>, mesmo que o sujeito seja longo.' },
    { id: 'vg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 2, k: 'vg-c3', q: 'Em “Ontem, o fiscal concluiu o relatório”, a supressão da vírgula manteria a correção gramatical da frase.', gab: 'C', com: '“Ontem” é um advérbio <b>curto</b> no começo da frase. Nesse caso, a vírgula é <b>facultativa</b>.' },
    { id: 'vg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'expl', d: 2, k: 'vg-c4', pg: 'x', q: 'Em “Os auditores, que trabalharam no sábado, terão folga”, entende-se que só uma parte dos auditores mencionados terá folga.', gab: 'E', x: ['só uma parte dos auditores mencionados terá folga', 'todos os auditores mencionados terão folga'], com: '<b>O correto seria:</b> <b>todos</b> terão folga. As vírgulas indicam uma oração explicativa, que vale para o grupo inteiro.' },
    { id: 'vg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'expl', d: 3, k: 'vg-c5', pg: 'x', q: 'Em “Os contribuintes que pagaram em dia receberam desconto”, a inserção de vírgulas para isolar a oração “que pagaram em dia” manteria o sentido original da frase.', gab: 'E', x: ['manteria o sentido original', 'alteraria o sentido original'], com: '<b>O correto seria:</b> o sentido <b>mudaria</b>. Sem vírgulas, só uma parte pagou em dia; com vírgulas, todos os contribuintes teriam pago.' },
    { id: 'vg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'vg-c7', q: 'Em “O chefe assinou o parecer, e a secretária enviou o ofício”, a vírgula antes de “e” está correta, pois as orações têm sujeitos diferentes.', gab: 'C', com: 'Os sujeitos são “o chefe” e “a secretária”. Com <b>sujeitos diferentes</b>, a vírgula antes de “e” é aceita.' },
    { id: 'vg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'vg-c8', q: 'Em “O prazo acabou; o sistema, porém, continuou aberto”, as vírgulas isolam uma conjunção deslocada.', gab: 'C', com: '“Porém” ficaria no começo da oração. Como está no <b>meio</b>, fica entre <b>duas vírgulas</b>.' },
    { id: 'vg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'vg-c10', q: 'Em “O relatório – concluído em março – apontou três falhas”, a substituição dos travessões por vírgulas manteria a correção gramatical da frase.', gab: 'C', com: 'O trecho é uma explicação intercalada. Pode ficar entre <b>travessões, vírgulas ou parênteses</b>.' },
    { id: 'vg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'adv', d: 3, k: 'vg-c2', pg: 't', q: 'Em “Quando o prazo terminou, o sistema foi bloqueado”, a vírgula que separa a oração inicial é facultativa.', gab: 'E', x: ['facultativa', 'obrigatória'], com: '<b>O correto seria:</b> <b>obrigatória</b>. A oração adverbial veio antes da principal, fora da ordem direta.' },
    { id: 'vg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'out', d: 2, k: 'vg-c9', pg: 't', q: 'Em “Faltaram três itens: a nota, o recibo e o contrato”, a substituição dos dois-pontos por ponto e vírgula manteria a correção gramatical da frase.', gab: 'E', x: ['manteria', 'prejudicaria'], com: '<b>O correto seria:</b> a troca <b>prejudicaria</b> a correção. Quem anuncia uma lista são os dois-pontos; o ponto e vírgula só separa partes.' },
    { id: 'vg-fgv01', b: 'FGV', tipo: 'ME', s: 'proib', d: 2, k: 'vg-c1', pg: '-rrrr', q: 'Assinale a frase corretamente pontuada:',
      alt: ['No fim do mês passado, a equipe concluiu a auditoria;', 'A equipe concluiu, a auditoria da obra;', 'O chefe informou, que a auditoria acabou;', 'A conclusão, da auditoria foi adiada;', 'A equipe de auditoria, concluiu o trabalho ontem.'], gab: 0, com: 'A expressão de tempo é longa e veio para o começo: a vírgula é <b>obrigatória</b>. O resto está na ordem direta.', ex: ['', 'Separou o verbo do complemento.', 'Separou o verbo da oração que o completa.', 'Separou o nome do seu complemento.', 'Separou sujeito e verbo.'] },
    { id: 'vg-fgv02', b: 'FGV', tipo: 'ME', s: 'expl', d: 3, k: 'vg-c5', pg: 'xxx-x', q: 'A frase em que a retirada de toda a pontuação interna muda o sentido, sem causar erro gramatical, é:',
      alt: ['Ontem, os servidores fizeram o curso;', 'Hoje, haverá reunião no setor;', 'Aqui, todos trabalham muito;', 'Os servidores, que fizeram o curso, foram promovidos;', 'Amanhã, o curso será aberto.'], gab: 3, com: 'Com vírgulas, <b>todos</b> fizeram o curso. Sem elas, só os que fizeram o curso foram promovidos.', ex: ['A vírgula é facultativa: o sentido não muda.', 'A vírgula é facultativa: o sentido não muda.', 'A vírgula é facultativa: o sentido não muda.', '', 'A vírgula é facultativa: o sentido não muda.'] },
    { id: 'vg-fgv03', b: 'FGV', tipo: 'ME', s: 'out', d: 2, k: 'vg-c9', pg: 'c-ccc', q: 'A frase em que os dois-pontos introduzem uma explicação é:',
      alt: ['Comprou três itens: lápis, papel e tinta;', 'Não viajou: estava doente;', 'O chefe avisou: “A sala está fechada.”;', 'O setor tem dois turnos: manhã e tarde;', 'O diretor perguntou: “Quem assinou o termo?”.'], gab: 1, com: 'Os dois-pontos equivalem a <b>“pois”</b>: não viajou, pois estava doente.', ex: ['Introduzem uma lista.', '', 'Introduzem uma fala.', 'Introduzem uma lista.', 'Introduzem uma fala.'] },
    { id: 'vg-fgv04', b: 'FGV', tipo: 'ME', s: 'expl', d: 2, k: 'vg-c6', pg: 'cccc-', q: 'A frase em que a vírgula isola um vocativo é:',
      alt: ['Ontem, a sessão começou tarde;', 'Brasília, capital do país, sediou a sessão;', 'A sessão, porém, começou tarde;', 'Vieram juízes, fiscais e peritos;', 'Senhores, a sessão vai começar.'], gab: 4, com: '“Senhores” é o <b>chamamento</b>: indica com quem se fala, e não faz parte do sujeito.', ex: ['Marca um advérbio no começo da frase.', 'Isola um aposto.', 'Isola uma conjunção deslocada.', 'Separa itens de uma lista.', ''] },
    { id: 'vg-fgv05', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'vg-c8', pg: 'rr-rr', q: 'Assinale a opção em que a pontuação está correta:',
      alt: ['O prazo acabou; o sistema porém, continuou aberto;', 'O prazo acabou; o sistema, porém continuou aberto;', 'O prazo acabou; o sistema, porém, continuou aberto;', 'O prazo, acabou; o sistema, porém, continuou aberto;', 'O prazo acabou; o sistema, porém, continuou, aberto.'], gab: 2, com: '“Porém” está no meio da oração e fica entre <b>duas vírgulas</b>.', ex: ['Falta a primeira vírgula.', 'Falta a segunda vírgula.', '', 'Separou “o prazo” do verbo.', 'Separou o verbo “continuou” do seu predicativo.'] },
    { id: 'vg-fgv06', b: 'FGV', tipo: 'ME', s: 'adv', d: 2, k: 'vg-c2', pg: '-cccc', q: 'A frase em que a vírgula se justifica pela antecipação de uma circunstância de tempo é:',
      alt: ['Depois de três meses de obras, o prédio foi reaberto;', 'O prédio tem salas, copa e garagem;', 'O prédio, sede do tribunal, foi reaberto;', 'Pedro, o prédio foi reaberto;', 'O prédio foi reaberto, mas falta mobília.'], gab: 0, com: '“Depois de três meses de obras” indica <b>tempo</b> e saiu do fim da frase para o começo.', ex: ['', 'Separa itens de uma lista.', 'Isolam um aposto.', 'Isola um vocativo.', 'Separa uma oração com “mas”.'] },
    { id: 'vg-fgv07', b: 'FGV', tipo: 'ME', s: 'out', d: 3, k: 'vg-c11', pg: 'rrr-t', q: 'Assinale a frase em que o ponto e vírgula foi empregado corretamente:',
      alt: ['Quando o prazo acabou; o sistema fechou;', 'O relatório do setor; foi aprovado;', 'O chefe disse; que o prazo acabou;', 'Vieram Ana, do setor fiscal; Bruno, do jurídico; e Caio, da contabilidade;', 'Comprou três itens; lápis, papel e tinta.'], gab: 3, com: 'Cada item já tem uma vírgula interna. O <b>ponto e vírgula</b> mostra onde termina um item e começa o outro.', ex: ['A oração do começo se separa por vírgula.', 'Separou sujeito e verbo.', 'Separou o verbo do complemento.', '', 'Para anunciar a lista, usam-se dois-pontos.'] },
    { id: 'vg-fcc01', b: 'FCC', tipo: 'ME', s: 'proib', d: 2, k: 'vg-c1', pg: 'r-rrr', q: 'A pontuação está correta em',
      alt: ['Os servidores do setor de arrecadação, concluíram o relatório.', 'Os servidores do setor de arrecadação concluíram o relatório.', 'Os servidores do setor de arrecadação concluíram, o relatório.', 'Os servidores, do setor de arrecadação concluíram o relatório.', 'Os servidores do setor, de arrecadação concluíram o relatório.'], gab: 1, com: 'Tudo está na <b>ordem direta</b>: sujeito, verbo e complemento. Não cabe nenhuma vírgula.', ex: ['Separou sujeito e verbo.', '', 'Separou o verbo do complemento.', 'Uma vírgula só rompe o sujeito.', 'Uma vírgula só rompe o sujeito.'] },
    { id: 'vg-fcc02', b: 'FCC', tipo: 'ME', s: 'adv', d: 2, k: 'vg-c2', pg: 'rrrr-', q: 'Na frase “O fiscal lavrou o auto após a análise dos documentos”, deslocando-se para o início o trecho “após a análise dos documentos”, a pontuação correta é',
      alt: ['Após a análise dos documentos o fiscal, lavrou o auto.', 'Após, a análise dos documentos o fiscal lavrou o auto.', 'Após a análise, dos documentos o fiscal lavrou o auto.', 'Após a análise dos documentos, o fiscal, lavrou o auto.', 'Após a análise dos documentos, o fiscal lavrou o auto.'], gab: 4, com: 'A expressão deslocada é longa e termina em “documentos”: ali fica a <b>única</b> vírgula.', ex: ['Separou sujeito e verbo.', 'Rompeu a expressão deslocada.', 'Rompeu a expressão deslocada.', 'A segunda vírgula separa sujeito e verbo.', ''] },
    { id: 'vg-fcc03', b: 'FCC', tipo: 'ME', s: 'expl', d: 2, k: 'vg-c4', pg: 'cc-cc', q: 'Na frase “A cidade, que tem dois rios, sofre com enchentes”, as vírgulas isolam',
      alt: ['uma oração que restringe o sentido de “cidade”.', 'um chamamento.', 'uma oração que explica o termo “cidade”.', 'os itens de uma lista.', 'uma circunstância de tempo deslocada.'], gab: 2, com: 'A oração traz uma informação a mais sobre a cidade: é <b>explicativa</b>.', ex: ['A oração restritiva vem sem vírgulas.', 'Não há ninguém sendo chamado.', '', 'Não há enumeração.', 'O trecho não indica tempo.'] },
    { id: 'vg-fcc04', b: 'FCC', tipo: 'ME', s: 'expl', d: 3, k: 'vg-c5', pg: 'xxx-x', q: 'Considere: I. Os alunos, que estudaram, foram aprovados. II. Hoje, o setor estará fechado. III. Os fiscais, que viajaram ontem, já voltaram. A retirada das vírgulas altera o sentido do que se afirma em',
      alt: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'], gab: 3, com: 'Em I e III, a oração deixaria de <b>explicar</b> e passaria a <b>restringir</b>. Em II, a vírgula é facultativa.', ex: ['Em III, o sentido também muda.', 'Em II, a vírgula é facultativa.', 'Em II, a vírgula é facultativa.', '', 'Em II, a vírgula é facultativa.'] },
    { id: 'vg-fcc05', b: 'FCC', tipo: 'ME', s: 'con', d: 2, k: 'vg-c7', pg: '-rrrr', q: 'A vírgula antes de “e” justifica-se por separar orações com sujeitos diferentes em',
      alt: ['O prazo terminou, e a equipe entregou o relatório.', 'A equipe comprou lápis, e papel.', 'O fiscal analisou, e arquivou o processo.', 'Ana, e Bruno assinaram o termo.', 'A sala é ampla, e clara.'], gab: 0, com: 'São duas orações, com os sujeitos <b>“o prazo”</b> e <b>“a equipe”</b>.', ex: ['', 'O “e” liga dois complementos.', 'O sujeito é o mesmo: “o fiscal”.', 'O “e” liga dois núcleos do mesmo sujeito.', 'O “e” liga duas características.'] },
    { id: 'vg-fcc06', b: 'FCC', tipo: 'ME', s: 'out', d: 2, k: 'vg-c10', pg: 'trr-t', q: 'Na frase “A reunião (marcada para as dez horas) foi cancelada”, sem prejuízo da correção gramatical, os parênteses podem ser substituídos por',
      alt: ['dois-pontos depois de “reunião”.', 'uma vírgula apenas depois de “horas”.', 'uma vírgula apenas depois de “reunião”.', 'duas vírgulas ou dois travessões.', 'ponto e vírgula depois de “horas”.'], gab: 3, com: 'O trecho intercalado precisa ficar isolado dos <b>dois lados</b>: vírgulas ou travessões.', ex: ['Dois-pontos não isolam trecho intercalado.', 'Uma vírgula só separaria sujeito e verbo.', 'Faltaria a segunda vírgula.', '', 'Separaria sujeito e verbo.'] },
    { id: 'vg-fcc07', b: 'FCC', tipo: 'ME', s: 'out', d: 3, k: 'vg-c9', pg: 'r-rrr', q: 'A frase “Não houve aula, pois faltou energia” está reescrita com o mesmo sentido e com pontuação correta em',
      alt: ['Não houve: aula, faltou energia.', 'Não houve aula: faltou energia.', 'Não houve aula; pois, faltou energia.', 'Não houve aula, pois: faltou energia.', 'Não: houve aula, pois faltou energia.'], gab: 1, com: 'Os <b>dois-pontos</b> anunciam a explicação e ocupam o lugar de “pois”.', ex: ['Separou o verbo do complemento.', '', 'Não cabe vírgula entre “pois” e a oração que ele introduz.', '“Pois” já liga as orações: não cabem dois-pontos.', 'Mudou o sentido: passou a afirmar que houve aula.'] },
    { id: 'vg-fcc08', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'vg-c8', pg: 'rrrr-', q: 'A passagem “O projeto é caro. Portanto, foi adiado” está reescrita com pontuação correta em',
      alt: ['O projeto é caro; foi portanto, adiado.', 'O projeto é caro, foi; portanto, adiado.', 'O projeto é caro; foi, portanto adiado.', 'O projeto, é caro; portanto, foi adiado.', 'O projeto é caro; foi, portanto, adiado.'], gab: 4, com: '“Portanto” foi para o meio da oração e ficou entre <b>duas vírgulas</b>.', ex: ['Falta a primeira vírgula.', 'O ponto e vírgula rompeu “foi adiado”.', 'Falta a segunda vírgula.', 'Separou sujeito e verbo.', ''] }
  ]
});

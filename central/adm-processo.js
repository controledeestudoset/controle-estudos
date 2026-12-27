/* Central de Estudos — Direito Administrativo › Processo administrativo federal. Conteúdo autoral; ids FIXOS. */
(() => {
const P = 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm';
centralAdd({
  id: 'adm-processo', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 9.784/1999, conferida no Planalto; Súmulas Vinculantes 5 e 21 e Súmula 633 do STJ em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🚪 A quem se aplica e como começa', ini: 'quando você pede algo a um órgão federal, nasce um processo administrativo. Esta lei diz como ele anda.', h: `
      <ul><li><b>Vale para</b> a administração <b>federal</b>, direta e indireta.</li><li><b>Vale também</b> para o Legislativo e o Judiciário da União, quando exercem <b>função administrativa</b>.</li><li><b>Estados e municípios:</b> só se <b>não tiverem lei própria</b>, segundo o STJ.</li><li><b>Se houver lei específica</b> para o caso, esta lei só <b>completa</b> o que faltar.</li></ul>
      <p><b>Como começa?</b> <b>De ofício</b> (por iniciativa do órgão) ou <b>a pedido</b> do interessado.</p>
      <p><b>O pedido</b> é por escrito, mas a lei pode aceitar o oral. O órgão <b>não pode recusar</b> documentos sem dar o motivo.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Interessado</th><th>Direito ou interesse</th></tr></thead><tbody>
      <tr><td>Pessoa ou empresa</td><td><b>Próprio</b></td></tr>
      <tr><td>Quem não iniciou, mas pode ser <b>afetado</b></td><td><b>Próprio</b></td></tr>
      <tr><td>Associação</td><td><b>Coletivo</b> ou difuso</td></tr></tbody></table></div>
      <p><b>Idade:</b> maior de <b>18 anos</b>, salvo norma própria. <b>Advogado</b> é opcional, salvo se a lei exigir.</p>` },
    { t: '👤 Competência, impedimento e suspeição', ini: 'quem decide precisa ter essa tarefa por lei e não pode ter interesse no resultado.', h: `
      <p><b>A competência é irrenunciável.</b> Mas parte dela pode ser <b>delegada</b>.</p>
      <p><b>Não se delega</b> (macete: <b>CENORA</b>):</p>
      <ul><li><b>CE:</b> competência <b>exclusiva</b>;</li><li><b>NO:</b> atos <b>normativos</b>;</li><li><b>RA:</b> decisão de <b>recurso administrativo</b>.</li></ul>
      <p><b>A delegação</b> é publicada e pode ser <b>revogada a qualquer tempo</b>. A decisão vale como sendo <b>de quem recebeu</b> a tarefa.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Impedi&shy;mento</th><th>Suspeição</th></tr></thead><tbody>
      <tr><td><b>Causa</b></td><td><b>Interesse</b>, participação ou briga na Justiça</td><td><b>Amizade íntima</b> ou inimizade notória</td></tr>
      <tr><td><b>O servidor</b></td><td><b>Deve</b> avisar</td><td><b>Pode</b> ser questionado</td></tr></tbody></table></div>
      <p>Não avisar o impedimento é <b>falta grave</b>.</p>` },
    { t: '⏱️ Intimação e prazos', ini: 'a pessoa precisa ser avisada do que acontece no processo. Esse aviso é a intimação.', h: `
      <p><b>Para comparecer:</b> aviso com, no mínimo, <b>3 dias úteis</b> de antecedência.</p>
      <p><b>Não respondeu à intimação?</b></p>
      <ul><li><b>não</b> significa que os fatos são verdadeiros;</li><li><b>não</b> é desistência de direito;</li><li>o processo <b>continua</b>, com direito de defesa.</li></ul>
      <p><b>Intimação com defeito:</b> é nula, mas o <b>comparecimento</b> da pessoa corrige a falha.</p>
      <p><b>Contagem:</b> <b>exclui</b> o dia do começo e <b>inclui</b> o do fim. Os dias são <b>corridos</b>. Se cair em dia sem expediente, vai para o próximo dia útil.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Prazo</th><th>Quanto</th></tr></thead><tbody>
      <tr><td>Atos em geral</td><td><b>5 dias</b>, até o dobro</td></tr>
      <tr><td>Parecer obrigatório</td><td>Até <b>15 dias</b></td></tr>
      <tr><td>Alegações finais</td><td>Até <b>10 dias</b></td></tr>
      <tr><td>Decidir, depois da instrução</td><td>Até <b>30 dias</b> + 30</td></tr></tbody></table></div>
      <p><b>Prioridade:</b> pessoa com <b>60 anos</b> ou mais, com deficiência ou com doença grave.</p>` },
    { t: '✍️ Decisão e motivação', ini: 'o órgão não pode deixar o pedido parado para sempre. Ele tem o dever de responder.', h: `
      <p><b>A decisão é obrigatória</b> e precisa ser <b>explícita</b>.</p>
      <p><b>Deve explicar os motivos quando, por exemplo:</b></p>
      <ul><li><b>nega</b> ou limita direito;</li><li>aplica <b>sanção</b>;</li><li>decide <b>recurso</b> ou concurso;</li><li><b>dispensa</b> licitação;</li><li><b>anula, revoga</b> ou convalida um ato.</li></ul>
      <p><b>Pode copiar os motivos de um parecer?</b> <b>Sim</b>: basta declarar que concorda com ele. O parecer passa a <b>fazer parte</b> do ato.</p>
      <p><b>Desistência:</b> o interessado pode <b>desistir</b> do pedido por escrito. Mas a Administração pode <b>continuar</b>, se houver interesse público.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Decisão coordenada</th><th></th></tr></thead><tbody>
      <tr><td><b>Quando</b></td><td><b>3 ou mais</b> setores, órgãos ou entidades</td></tr>
      <tr><td><b>Não cabe</b></td><td><b>Licitação</b>, poder de <b>punir</b> e autoridades de <b>Poderes distintos</b></td></tr></tbody></table></div>` },
    { t: '🔁 Recurso e revisão', ini: 'quem não concorda com a decisão pode pedir que ela seja reexaminada.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Recurso</th><th>Revisão</th></tr></thead><tbody>
      <tr><td><b>Prazo</b></td><td><b>10 dias</b></td><td>A <b>qualquer tempo</b></td></tr>
      <tr><td><b>Motivo</b></td><td>Legalidade ou <b>mérito</b></td><td><b>Fato novo</b></td></tr>
      <tr><td><b>Pode piorar?</b></td><td><b>Sim</b>, com aviso antes</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>O recurso:</b></p>
      <ul><li>vai para <b>quem decidiu</b>. Se não mudar de ideia em <b>5 dias</b>, a pessoa envia ao superior;</li><li>passa por, no máximo, <b>3 instâncias</b>;</li><li>em regra, <b>não suspende</b> a decisão;</li><li><b>não exige</b> depósito nem garantia de bens (Súmula Vinculante 21).</li></ul>
      <p><b>Recurso a órgão errado:</b> não é julgado, mas a Administração <b>indica o certo</b> e <b>devolve o prazo</b>.</p>
      <p><b>Fora do prazo:</b> não é julgado. Mesmo assim, o órgão <b>pode rever</b> o ato ilegal por conta própria.</p>` }
  ],
  bizus: ['Lei federal; nos demais, só se faltar lei própria.', 'CENORA não se delega.', 'Silêncio na intimação não é confissão.', 'Parecer pode virar motivo do ato.', 'Recurso pode piorar; revisão não.'],
  jogos: [
    { id: 'yy-j1', tipo: 'liga', t: 'A lei se aplica diretamente?', op: ['Sim', 'Não'], itens: [
      { q: 'Tribunal federal, ao cuidar das férias dos servidores', r: 0, e: 'É função administrativa.' }, { q: 'Município que tem lei própria', r: 1, e: 'Ele segue a sua lei.' }] },
    { id: 'yy-j2', tipo: 'liga', t: 'Impedimento ou suspeição?', op: ['Impedimento', 'Suspeição'], itens: [
      { q: 'O servidor é inimigo notório do interessado', r: 1, e: 'É relação pessoal.' }, { q: 'O servidor processa o interessado na Justiça', r: 0, e: 'É litígio.' }] },
    { id: 'yy-j3', tipo: 'liga', t: 'Qual o prazo?', op: ['3 dias úteis', '5 dias', '10 dias'], itens: [
      { q: 'Alegações finais', r: 2, e: 'É o prazo máximo.' }, { q: 'Aviso para comparecer', r: 0, e: 'É a antecedência mínima.' }, { q: 'Atos em geral', r: 1, e: 'Pode ir até o dobro.' }] },
    { id: 'yy-j4', tipo: 'liga', t: 'Cabe decisão coordenada?', op: ['Cabe', 'Não cabe'], itens: [
      { q: 'Licitação', r: 1, e: 'A lei exclui.' }, { q: 'Tema relevante com quatro órgãos em desacordo', r: 0, e: 'São três ou mais.' }] },
    { id: 'yy-j5', tipo: 'liga', t: 'Recurso ou revisão?', op: ['Recurso', 'Revisão'], itens: [
      { q: 'A qualquer tempo, com fato novo', r: 1, e: 'Vale para sanções.' }, { q: 'Em dez dias, contra a decisão', r: 0, e: 'É o prazo comum.' }] }
  ],
  fonte: {
    p1: { r: 'Lei 9.784/1999, arts. 1º, § 1º, e 69', u: P, t: '§ 1º Os preceitos desta Lei também se aplicam aos órgãos dos Poderes <b>Legislativo e Judiciário da União</b>, quando no desempenho de <b>função administrativa</b>. […] Artigo 69. Os processos administrativos específicos continuarão a reger-se por lei própria, aplicando-se-lhes apenas <b>subsidiariamente</b> os preceitos desta Lei.' },
    p5: { r: 'Lei 9.784/1999, arts. 5º, 6º, p. único, e 9º', u: P, t: 'Artigo 5º O processo administrativo pode iniciar-se <b>de ofício ou a pedido</b> de interessado. […] Parágrafo único. É vedada à Administração a <b>recusa imotivada</b> de recebimento de documentos […]. Artigo 9º São legitimados como interessados no processo administrativo: […] II - aqueles que, <b>sem terem iniciado o processo</b>, têm direitos ou interesses que possam ser afetados pela decisão a ser adotada; III - as organizações e associações representativas, no tocante a direitos e interesses <b>coletivos</b>; […]' },
    p13: { r: 'Lei 9.784/1999, arts. 11, 13 e 14', u: P, t: 'Artigo 11. A competência é <b>irrenunciável</b> […]. Artigo 13. <b>Não podem ser objeto de delegação</b>: I - a edição de atos de caráter <b>normativo</b>; II - a decisão de <b>recursos administrativos</b>; III - as matérias de competência <b>exclusiva</b> do órgão ou autoridade. […] § 2º O ato de delegação é revogável a qualquer tempo pela autoridade delegante. § 3º As decisões adotadas por delegação devem mencionar explicitamente esta qualidade e considerar-se-ão <b>editadas pelo delegado</b>.' },
    p18: { r: 'Lei 9.784/1999, arts. 18 a 20', u: P, t: 'Artigo 18. É <b>impedido</b> de atuar em processo administrativo o servidor ou autoridade que: I - tenha <b>interesse</b> direto ou indireto na matéria; […] III - esteja <b>litigando</b> judicial ou administrativamente com o interessado ou respectivo cônjuge ou companheiro. […] Parágrafo único. A omissão do dever de comunicar o impedimento constitui <b>falta grave</b>, para efeitos disciplinares. Artigo 20. Pode ser arguida a <b>suspeição</b> de autoridade ou servidor que tenha <b>amizade íntima ou inimizade notória</b> com algum dos interessados […]' },
    p26: { r: 'Lei 9.784/1999, arts. 26, §§ 2º e 5º, e 27', u: P, t: '§ 2º A intimação observará a antecedência mínima de <b>três dias úteis</b> quanto à data de comparecimento. […] § 5º As intimações serão nulas quando feitas sem observância das prescrições legais, mas o <b>comparecimento do administrado supre</b> sua falta ou irregularidade. Artigo 27. O desatendimento da intimação <b>não importa o reconhecimento</b> da verdade dos fatos, nem a renúncia a direito pelo administrado.' },
    p66: { r: 'Lei 9.784/1999, arts. 24, 49 e 66', u: P, t: 'Artigo 24. Inexistindo disposição específica, os atos […] devem ser praticados no prazo de <b>cinco dias</b>, salvo motivo de força maior. […] Artigo 49. Concluída a instrução de processo administrativo, a Administração tem o prazo de até <b>trinta dias</b> para decidir, salvo prorrogação por igual período expressamente motivada. […] Artigo 66. Os prazos começam a correr a partir da data da cientificação oficial, <b>excluindo-se</b> da contagem o dia do começo e <b>incluindo-se</b> o do vencimento. […] § 2º Os prazos expressos em dias contam-se de modo <b>contínuo</b>.' },
    p50: { r: 'Lei 9.784/1999, arts. 48 e 50, § 1º', u: P, t: 'Artigo 48. A Administração tem o <b>dever de explicitamente emitir decisão</b> nos processos administrativos […]. § 1º A motivação deve ser explícita, clara e congruente, podendo consistir em <b>declaração de concordância</b> com fundamentos de anteriores pareceres, informações, decisões ou propostas, que, neste caso, serão <b>parte integrante do ato</b>.' },
    p49a: { r: 'Lei 9.784/1999, art. 49-A, caput e § 6º', u: P, t: 'Artigo 49-A. No âmbito da Administração Pública federal, as decisões administrativas que exijam a participação de <b>3 (três) ou mais</b> setores, órgãos ou entidades poderão ser tomadas mediante <b>decisão coordenada</b> […]. § 6º <b>Não se aplica</b> a decisão coordenada aos processos administrativos: I - de licitação; II - relacionados ao poder sancionador; ou III - em que estejam envolvidas autoridades de Poderes distintos.' },
    p51: { r: 'Lei 9.784/1999, art. 51 e § 2º', u: P, t: 'Artigo 51. O interessado poderá, mediante manifestação escrita, <b>desistir</b> total ou parcialmente do pedido formulado ou, ainda, renunciar a direitos disponíveis. […] § 2º A desistência ou renúncia do interessado, conforme o caso, <b>não prejudica o prosseguimento</b> do processo, se a Administração considerar que o interesse público assim o exige.' },
    p56: { r: 'Lei 9.784/1999, arts. 56, 57, 59 e 61', u: P, t: 'Artigo 56. Das decisões administrativas cabe recurso, em face de razões de <b>legalidade e de mérito</b>. § 1º O recurso será dirigido à <b>autoridade que proferiu a decisão</b>, a qual, se não a reconsiderar no prazo de cinco dias, o encaminhará à autoridade superior. […] Artigo 57. O recurso administrativo tramitará no máximo por <b>três instâncias</b> administrativas, salvo disposição legal diversa. […] Artigo 59. Salvo disposição legal específica, é de <b>dez dias</b> o prazo para interposição de recurso administrativo […]. Artigo 61. Salvo disposição legal em contrário, o recurso <b>não tem efeito suspensivo</b>.' },
    p64: { r: 'Lei 9.784/1999, arts. 63, § 1º, 64, p. único, e 65', u: P, t: '§ 1º Na hipótese do inciso II [órgão incompetente], será indicada ao recorrente a autoridade competente, sendo-lhe <b>devolvido o prazo</b> para recurso. […] Parágrafo único. Se da aplicação do disposto neste artigo puder decorrer <b>gravame à situação do recorrente</b>, este deverá ser <b>cientificado</b> para que formule suas alegações antes da decisão. […] Artigo 65. Os processos administrativos de que resultem sanções poderão ser <b>revistos, a qualquer tempo</b>, a pedido ou de ofício, quando surgirem fatos novos […]. Parágrafo único. Da revisão do processo <b>não poderá resultar agravamento</b> da sanção.' }
  },
  lei: [['p1', 'p5'], ['p13', 'p18'], ['p26', 'p66'], ['p50', 'p49a', 'p51'], ['p56', 'p64']],
  subs: [['ini', 'Alcance e início'], ['cmp', 'Competência, impedimento e suspeição'], ['pra', 'Intimação e prazos'], ['dec', 'Decisão e motivação'], ['rec', 'Recurso e revisão']],
  tec: [],
  cards: [
    { id: 'yy-c1', f: 'A Lei 9.784 vale para o Judiciário da União?', v: '<b>Sim</b>, na função <b>administrativa</b>' },
    { id: 'yy-c2', f: 'Vale para estados e municípios?', v: 'Só se <b>não houver lei própria</b>' },
    { id: 'yy-c3', f: 'Como o processo começa?', v: 'De <b>ofício</b> ou a <b>pedido</b>' },
    { id: 'yy-c4', f: 'O que não se delega?', v: '• Competência <b>exclusiva</b><br>• Ato <b>normativo</b><br>• <b>Recurso</b>' },
    { id: 'yy-c5', f: 'Impedimento × suspeição?', v: '• Impedimento: <b>interesse</b>, litígio<br>• Suspeição: <b>amizade ou inimizade</b>' },
    { id: 'yy-c6', f: 'Antecedência da intimação para comparecer?', v: '<b>3 dias úteis</b>, no mínimo' },
    { id: 'yy-c7', f: 'Não atendeu à intimação: é confissão?', v: '<b>Não</b><br>O processo continua' },
    { id: 'yy-c8', f: 'Como se contam os prazos?', v: '<b>Exclui</b> o começo e <b>inclui</b> o fim<br>Dias <b>corridos</b>' },
    { id: 'yy-c9', f: 'Prazo para decidir depois da instrução?', v: '<b>30 dias</b>, mais 30 com motivo' },
    { id: 'yy-c10', f: 'Pode motivar concordando com um parecer?', v: '<b>Sim</b><br>Ele passa a fazer parte do ato' },
    { id: 'yy-c11', f: 'Decisão coordenada: quando e quando não?', v: '• <b>3 ou mais</b> órgãos<br>• Não: licitação, sanção e Poderes distintos' },
    { id: 'yy-c12', f: 'O interessado desistiu: o processo para?', v: 'Pode <b>continuar</b>, se houver interesse público' },
    { id: 'yy-c13', f: 'Recurso: prazo, instâncias e efeito?', v: '• <b>10 dias</b><br>• Até <b>3</b> instâncias<br>• Em regra, <b>não suspende</b>' },
    { id: 'yy-c14', f: 'Recurso × revisão: pode piorar?', v: '• Recurso: <b>sim</b>, com aviso<br>• Revisão: <b>não</b>' },
    { id: 'yy-c15', f: 'Recurso exige depósito prévio?', v: '<b>Não</b><br>É inconstitucional' }
  ],
  questoes: [
    { id: 'yy-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 3, k: 'yy-c1', l: ['p1'], pg: 'x', q: 'A Lei 9.784/1999 não se aplica aos órgãos do Poder Judiciário da União no desempenho de função administrativa.', gab: 'E', x: ['não se aplica', 'aplica-se'], com: '<b>O correto seria:</b> a lei inclui também o <b>Legislativo</b> da União nessa função.' },
    { id: 'yy-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ini', d: 2, k: 'yy-c3', l: ['p5'], q: 'O processo administrativo pode começar de ofício ou a pedido do interessado.', gab: 'C', com: '<b>De ofício</b> é por iniciativa da própria Administração.' },
    { id: 'yy-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 3, k: 'yy-c4', l: ['p13'], q: 'A decisão de recurso administrativo não pode ser objeto de delegação.', gab: 'C', com: 'Também não se delegam os atos <b>normativos</b> e a competência <b>exclusiva</b>.' },
    { id: 'yy-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 3, k: 'yy-c5', l: ['p18'], pg: 'c', q: 'A amizade íntima entre o servidor e o interessado é causa de impedimento.', gab: 'E', x: ['impedimento', 'suspeição'], com: '<b>O correto seria:</b> o impedimento vem de <b>interesse</b>, de participação no processo ou de litígio.' },
    { id: 'yy-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 3, k: 'yy-c7', l: ['p26'], pg: 'r', q: 'O não atendimento da intimação pelo interessado importa o reconhecimento da verdade dos fatos.', gab: 'E', x: ['importa', 'não importa'], com: '<b>O correto seria:</b> o processo segue, com <b>ampla defesa</b>.' },
    { id: 'yy-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pra', d: 2, k: 'yy-c8', l: ['p66'], q: 'Na contagem dos prazos, exclui-se o dia do começo e inclui-se o do vencimento.', gab: 'C', com: 'Os prazos em dias são <b>contínuos</b>.' },
    { id: 'yy-ce07', b: 'Cebraspe', tipo: 'CE', s: 'dec', d: 3, k: 'yy-c10', l: ['p50'], pg: 'r', q: 'A motivação do ato administrativo não pode consistir em declaração de concordância com parecer anterior.', gab: 'E', x: ['não pode', 'pode'], com: '<b>O correto seria:</b> o parecer passa a ser <b>parte do ato</b>.' },
    { id: 'yy-ce08', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 3, k: 'yy-c14', l: ['p64'], q: 'Da revisão de processo de que resultou sanção não pode resultar agravamento da pena.', gab: 'C', com: 'No <b>recurso</b>, a piora é possível, desde que a pessoa seja avisada antes.' },
    { id: 'yy-ce09', b: 'Cebraspe', tipo: 'CE', s: 'rec', d: 2, k: 'yy-c13', l: ['p56'], pg: 'i', q: 'O recurso administrativo tem, em regra, efeito suspensivo.', gab: 'E', x: ['tem', 'não tem'], com: '<b>O correto seria:</b> a autoridade pode dar esse efeito se houver <b>justo receio de prejuízo</b> de difícil reparação.' },
    { id: 'yy-fgv01', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'yy-c14', l: ['p64'], pg: 'ccc-c', q: 'Ao julgar o recurso de uma empresa contra multa de 10 mil reais, a autoridade percebeu que o valor correto, pela lei, seria de 15 mil reais. Ela:',
      alt: ['não pode aumentar a multa em nenhum caso;', 'pode aumentar a multa sem avisar;', 'deve cancelar a multa;', 'pode aumentar a multa, depois de dar ciência à empresa para se manifestar;', 'deve enviar o caso ao juiz.'], gab: 3, com: 'A empresa deve poder <b>se manifestar antes</b>.', ex: ['A lei admite a piora no recurso.', 'A lei exige a ciência prévia.', 'O erro de valor não apaga a infração.', '', 'A própria autoridade decide.'] },
    { id: 'yy-fgv02', b: 'FGV', tipo: 'ME', s: 'cmp', d: 3, k: 'yy-c4', l: ['p13'], pg: 'c-ccc', q: 'Um diretor quer delegar tarefas a um chefe de setor. A lei permite que ele delegue:',
      alt: ['a edição de portaria normativa;', 'a assinatura de certidões de rotina;', 'matéria de sua competência exclusiva;', 'o julgamento de recurso administrativo;', 'toda a sua competência, de forma definitiva.'], gab: 1, com: 'As outras tarefas estão na <b>lista de proibições</b>.', ex: ['Ato normativo não se delega.', '', 'A lei proíbe.', 'Essa decisão não se delega.', 'Só parte dela se delega, e o ato é revogável.'] },
    { id: 'yy-fgv03', b: 'FGV', tipo: 'ME', s: 'dec', d: 3, k: 'yy-c11', l: ['p49a'], pg: 'cccc-', q: 'Um tema relevante envolve quatro órgãos do Executivo federal, que discordam entre si e atrasam a solução. Não se trata de licitação nem de sanção. A decisão coordenada, nesse caso:',
      alt: ['só vale entre Poderes distintos;', 'não pode ser usada, pois há mais de três órgãos;', 'só pode ser usada com ordem judicial;', 'depende da concordância do Congresso;', 'pode ser usada.'], gab: 4, com: 'São <b>três ou mais</b> órgãos.', ex: ['A lei exclui esse caso.', 'Três é o mínimo, e não o máximo.', 'A lei não exige isso.', 'A lei não exige isso.', ''] },
    { id: 'yy-fgv04', b: 'FGV', tipo: 'ME', s: 'pra', d: 3, k: 'yy-c6', l: ['p26'], pg: 'cc-cc', q: 'Um órgão federal intimou um cidadão na segunda-feira para comparecer na terça-feira da mesma semana. Ele não foi. A intimação:',
      alt: ['é válida, pois ele recebeu o aviso;', 'é válida, e os fatos são tidos como verdadeiros;', 'é irregular, por falta da antecedência mínima;', 'só seria válida se feita por oficial de justiça;', 'exigia dez dias de antecedência.'], gab: 2, com: 'Faltou a antecedência de <b>3 dias úteis</b>.', ex: ['O prazo mínimo não foi respeitado.', 'A ausência não gera esse efeito.', '', 'A lei admite outros meios.', 'O mínimo é de três dias úteis.'] },
    { id: 'yy-fgv05', b: 'FGV', tipo: 'ME', s: 'dec', d: 3, k: 'yy-c12', l: ['p51'], pg: '-cccc', q: 'Uma empresa pediu a análise de um produto e depois desistiu do pedido. O órgão notou indícios de risco à saúde pública. Nesse caso, o processo:',
      alt: ['pode continuar, se o interesse público exigir;', 'deve ser encerrado de imediato;', 'só continua se a empresa aceitar;', 'deve ser enviado ao Judiciário;', 'volta ao início, com novo pedido.'], gab: 0, com: 'O <b>interesse público</b> justifica a continuação.', ex: ['', 'A desistência não obriga a parar.', 'A lei não exige isso.', 'O órgão pode seguir sozinho.', 'A lei não prevê isso.'] },
    { id: 'yy-fgv06', b: 'FGV', tipo: 'ME', s: 'rec', d: 3, k: 'yy-c13', l: ['p56'], pg: 'ccc-c', q: 'Um cidadão recebeu a decisão que negou o seu pedido em um órgão federal, sem lei específica sobre prazos. Quer recorrer. O recurso deve ser apresentado:',
      alt: ['em 30 dias, ao tribunal de contas;', 'em 10 dias, diretamente ao ministro;', 'em 15 dias úteis, a um juiz federal;', 'em 10 dias, à autoridade que decidiu;', 'a qualquer tempo, à autoridade que decidiu.'], gab: 3, com: 'Essa autoridade pode <b>reconsiderar</b> em cinco dias.', ex: ['O prazo e o destino estão errados.', 'Ele é dirigido a quem decidiu.', 'O recurso é administrativo.', '', 'Isso vale para a revisão de sanção.'] },
    { id: 'yy-fgv07', b: 'FGV', tipo: 'ME', s: 'ini', d: 3, k: 'yy-c2', pg: 'c-ccc', q: 'Um município sem lei própria sobre processo administrativo quer saber qual prazo seguir para anular os seus atos. Segundo o STJ, a Lei 9.784/1999:',
      alt: ['nunca se aplica a municípios;', 'pode ser aplicada de forma subsidiária;', 'aplica-se só com autorização do Senado;', 'aplica-se só a estados;', 'revoga qualquer lei municipal sobre o tema.'], gab: 1, com: 'É o que diz a <b>Súmula 633</b> do STJ.', ex: ['Aplica-se quando falta lei local.', '', 'Não existe essa exigência.', 'A súmula inclui municípios.', 'A lei local prevalece, se existir.'] },
    { id: 'yy-fcc01', b: 'FCC', tipo: 'ME', s: 'cmp', d: 2, k: 'yy-c5', l: ['p18'], pg: 'cccc-', q: 'É impedido de atuar no processo administrativo o servidor que',
      alt: ['é amigo íntimo do interessado.', 'é inimigo notório do interessado.', 'já decidiu outros casos parecidos.', 'trabalha há pouco tempo no órgão.', 'litiga na Justiça com o interessado.'], gab: 4, com: 'Ele deve <b>comunicar</b> o fato e não atuar.', ex: ['É caso de suspeição.', 'É caso de suspeição.', 'Isso não afeta a sua atuação.', 'Isso não afeta a sua atuação.', ''] },
    { id: 'yy-fcc02', b: 'FCC', tipo: 'ME', s: 'pra', d: 3, k: 'yy-c9', l: ['p66'], pg: 'c-ccc', q: 'Concluída a instrução, a Administração deve decidir no prazo de até',
      alt: ['10 dias, sem prorrogação.', '30 dias, prorrogável por igual período.', '60 dias, sem prorrogação.', '90 dias, prorrogável uma vez.', '120 dias, sem prorrogação.'], gab: 1, com: 'A prorrogação precisa ser <b>motivada</b>.', ex: ['O prazo é maior.', '', 'A regra são 30 dias, com prorrogação.', 'O prazo é menor.', 'O prazo é menor.'] },
    { id: 'yy-fcc03', b: 'FCC', tipo: 'ME', s: 'rec', d: 3, k: 'yy-c15', pg: 'cc-cc', q: 'A exigência de depósito prévio em dinheiro para que o recurso administrativo seja aceito é',
      alt: ['permitida em qualquer caso.', 'permitida só para empresas.', 'inconstitucional.', 'obrigatória para multas altas.', 'decidida por cada órgão.'], gab: 2, com: 'É a <b>Súmula Vinculante 21</b>.', ex: ['O STF proíbe.', 'O STF proíbe para todos.', '', 'O STF proíbe.', 'O órgão não pode criar essa exigência.'] },
    { id: 'yy-fcc04', b: 'FCC', tipo: 'ME', s: 'dec', d: 2, k: 'yy-c11', l: ['p49a'], pg: '-cccc', q: 'A decisão coordenada não se aplica aos processos administrativos',
      alt: ['de licitação.', 'com três órgãos envolvidos.', 'com temas relevantes.', 'com quatro entidades federais.', 'com discordância entre os setores.'], gab: 0, com: 'A lei exclui também o poder de <b>punir</b> e os casos entre Poderes distintos.', ex: ['', 'Três é o número mínimo.', 'A relevância é um requisito.', 'O número atende à lei.', 'A discordância é um requisito.'] },
    { id: 'yy-fcc05', b: 'FCC', tipo: 'ME', s: 'ini', d: 2, k: 'yy-c3', l: ['p5'], pg: 'ccc-c', q: 'A pessoa que não iniciou o processo, mas pode ser afetada pela decisão,',
      alt: ['não pode participar.', 'só participa se pagar uma taxa.', 'só participa por ordem do juiz.', 'é considerada interessada.', 'participa apenas como testemunha.'], gab: 3, com: 'Ela tem <b>direito ou interesse</b> em jogo.', ex: ['A lei permite.', 'A lei não exige isso.', 'A lei não exige isso.', '', 'Ela é parte interessada.'] },
    { id: 'yy-fcc06', b: 'FCC', tipo: 'ME', s: 'pra', d: 2, k: 'yy-c7', l: ['p26'], pg: 'c-ccc', q: 'A intimação feita sem respeitar a lei é nula, mas a falha é corrigida',
      alt: ['pelo passar de cinco anos.', 'pelo comparecimento do administrado.', 'pela assinatura do superior.', 'pela publicação da decisão final.', 'por um novo processo em outro órgão.'], gab: 1, com: 'A pessoa mostrou que <b>soube</b> do ato.', ex: ['A lei não prevê isso.', '', 'A lei não prevê isso.', 'A pessoa já teria perdido a chance de defesa.', 'A lei não prevê isso.'] },
    { id: 'yy-fcc07', b: 'FCC', tipo: 'ME', s: 'rec', d: 3, k: 'yy-c13', l: ['p56'], pg: 'cc-cc', q: 'Salvo disposição legal diversa, o recurso administrativo tramitará por, no máximo,',
      alt: ['1 instância.', '2 instâncias.', '3 instâncias.', '4 instâncias.', '5 instâncias.'], gab: 2, com: 'A regra evita processos <b>sem fim</b>.', ex: ['O limite é maior.', 'O limite é maior.', '', 'O limite é menor.', 'O limite é menor.'] },
    { id: 'yy-fcc08', b: 'FCC', tipo: 'ME', s: 'cmp', d: 1, k: 'yy-c4', l: ['p13'], pg: 'cccc-', q: 'Quando uma decisão é tomada por delegação, ela é considerada editada',
      alt: ['pelo delegante.', 'pelos dois em conjunto.', 'pelo ministro da área.', 'pelo interessado.', 'pelo delegado, que recebeu a tarefa.'], gab: 4, com: 'A decisão deve <b>mencionar</b> que foi tomada por delegação.', ex: ['A lei diz o contrário.', 'A lei aponta só um.', 'Não é a regra da lei.', 'Ele não decide.', ''] }
  ]
});
})();

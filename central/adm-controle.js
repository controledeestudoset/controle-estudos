/* Central de Estudos — Direito Administrativo › Controle da Administração. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', M = 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12016.htm';
centralAdd({
  id: 'adm-controle', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 5º, 49, 70, 71 e 74, e Lei 12.016/2009, conferidas no Planalto; classificações e decisões do STF em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🔍 Tipos de controle', ini: 'todo mundo que cuida de dinheiro público precisa ser vigiado. Há várias formas de fazer isso.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Pelo critério</th><th>Tipos</th></tr></thead><tbody>
      <tr><td><b>Quem controla</b></td><td><b>Interno</b> (mesmo Poder), <b>externo</b> (outro Poder), <b>popular</b> (povo)</td></tr>
      <tr><td><b>Momento</b></td><td><b>Prévio</b>, <b>concomi&shy;tante</b> (durante) e <b>posterior</b></td></tr>
      <tr><td><b>Aspecto</b></td><td><b>Legalidade</b> (é legal?) e <b>mérito</b> (convém?)</td></tr>
      <tr><td><b>Amplitude</b></td><td><b>Hierár&shy;quico</b> (amplo) e <b>finalístico</b> (limitado)</td></tr></tbody></table></div>
      <p><b>Finalístico:</b> é o do ministério sobre a autarquia. Precisa estar <b>previsto em lei</b>.</p>
      <p><b>Controle interno:</b> cada Poder tem o seu. Se o responsável achar uma irregularidade e <b>não avisar</b> o TCU, responde <b>junto</b> (solidariamente).</p>
      <p><b>Controle popular:</b> qualquer <b>cidadão, partido, associação ou sindicato</b> pode denunciar ao TCU.</p>` },
    { t: '🏢 Controle administrativo', ini: 'a própria Administração olha os seus atos e corrige o que está errado.', h: `
      <p><b>É o mais amplo:</b> alcança a <b>legalidade</b> e o <b>mérito</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Meio</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Represen&shy;tação</b></td><td><b>Denunciar</b> uma irregularidade</td></tr>
      <tr><td><b>Reclamação</b></td><td>Pedir um <b>direito próprio</b></td></tr>
      <tr><td><b>Pedido de reconsi&shy;deração</b></td><td>À <b>mesma</b> autoridade</td></tr>
      <tr><td><b>Recurso hierárquico próprio</b></td><td>Ao <b>superior</b>, no mesmo órgão</td></tr>
      <tr><td><b>Recurso hierárquico impróprio</b></td><td>A <b>outra</b> pessoa ou órgão, sem hierarquia; exige <b>lei</b></td></tr></tbody></table></div>
      <p><b>Precisa esgotar a via administrativa antes de ir ao juiz?</b> Em regra, <b>não</b>. Exceções: a Justiça <b>Desportiva</b> e o <i>habeas data</i>, que exige prova da recusa.</p>` },
    { t: '🏛️ Controle legislativo', ini: 'deputados e senadores também fiscalizam o governo. Esse controle só existe nos casos da Constituição.', h: `
      <p><b>Controle político</b> do <b>Congresso Nacional</b>:</p>
      <ul><li><b>susta</b> decreto que passou do limite;</li><li><b>julga</b> as contas do presidente da República;</li><li><b>autoriza</b> viagem do presidente por mais de <b>15 dias</b>.</li></ul>
      <p><b>Câmara, Senado ou suas comissões</b> podem <b>convocar ministro</b>. Faltar sem justificar é <b>crime de responsabilidade</b>.</p>
      <p><b>Controle financeiro:</b> é o controle <b>externo</b>. Quem o exerce é o <b>Congresso</b>, com o <b>auxílio</b> do Tribunal de Contas.</p>
      <p><b>Olha cinco lados:</b> contábil, financeiro, orçamentário, operacional e patrimonial.</p>
      <p><b>E três critérios:</b> <b>legalidade</b>, <b>legitimidade</b> e <b>economicidade</b> (custo × benefício).</p>` },
    { t: '🧮 Tribunal de Contas', ini: 'o tribunal de contas não é do Judiciário. Ele ajuda o Legislativo a fiscalizar o dinheiro.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Contas de quem</th><th>O TCU</th><th>Quem julga</th></tr></thead><tbody>
      <tr><td><b>Presidente</b></td><td><b>Aprecia</b> (parecer em 60 dias)</td><td><b>Congresso</b></td></tr>
      <tr><td><b>Demais</b> adminis&shy;tradores</td><td><b>Julga</b></td><td><b>TCU</b></td></tr></tbody></table></div>
      <p><b>Prefeito:</b> quem julga é a <b>Câmara Municipal</b>. O parecer do tribunal só cai por <b>2/3</b> dos vereadores.</p>
      <p><b>Novo (EC 139/2026):</b> os tribunais de contas são <b>permanentes</b>. É proibido extinguir os que existem e criar outros.</p>
      <p><b>Ato ilegal:</b> o TCU dá prazo para corrigir. Se não for atendido, ele <b>susta o ato</b>.</p>
      <p><b>Contrato ilegal:</b> quem susta é o <b>Congresso</b>. Se nada for feito em <b>90 dias</b>, o TCU decide.</p>
      <p><b>Registro:</b> o TCU analisa a <b>admissão de pessoal</b> (menos cargo em comissão) e a <b>aposentadoria</b>. Para a aposentadoria, o prazo é de <b>5 anos</b> desde a chegada do processo, segundo o STF.</p>
      <p><b>Multa ou débito</b> imposto por ele vale como <b>título executivo</b>: pode ser cobrado na Justiça sem novo julgamento da dívida.</p>` },
    { t: '⚖️ Controle judicial', ini: 'quem se sente lesado pode ir ao juiz. Mas o juiz não escolhe no lugar do governante.', h: `
      <p><b>O juiz só age se alguém pedir</b>, e controla a <b>legalidade</b>. Ele <b>não revoga</b> ato de outro Poder: só <b>anula</b>.</p>
      <p><b>Ato discricionário também pode ser controlado,</b> se for ilegal ou desproporcional. O que o juiz não troca é o <b>mérito</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ação</th><th>Protege</th></tr></thead><tbody>
      <tr><td><b><i>Habeas corpus</i></b></td><td>Liberdade de <b>ir e vir</b></td></tr>
      <tr><td><b><i>Habeas data</i></b></td><td><b>Dados da própria pessoa</b></td></tr>
      <tr><td><b>Mandado de segurança</b></td><td>Direito <b>líquido e certo</b></td></tr>
      <tr><td><b>Ação popular</b></td><td>Patrimônio público, moralidade e ambiente</td></tr></tbody></table></div>
      <p><b>Mandado de segurança:</b> prazo de <b>120 dias</b>. Só com prova <b>pronta</b>, em documentos.</p>
      <p><b>Ação popular:</b> só o <b>cidadão</b> (quem pode votar) propõe. Empresa <b>não</b> pode. Não paga custas, salvo <b>má-fé</b>.</p>` }
  ],
  bizus: ['Interno: mesmo Poder. Externo: outro Poder.', 'Administração olha legalidade e mérito.', 'Quem faz o controle externo é o Congresso; o TCU ajuda.', 'Presidente: aprecia. Os demais: julga.', 'Juiz anula, mas não revoga ato de outro Poder.'],
  jogos: [
    { id: 'zg-j1', tipo: 'liga', t: 'Interno, externo ou popular?', op: ['Interno', 'Externo', 'Popular'], itens: [
      { q: 'O Congresso fiscaliza um ministério', r: 1, e: 'É outro Poder.' }, { q: 'Um morador denuncia ao TCU', r: 2, e: 'É o povo que controla.' }, { q: 'A CGU fiscaliza um ministério', r: 0, e: 'Os dois são do Executivo.' }] },
    { id: 'zg-j2', tipo: 'liga', t: 'Qual meio?', op: ['Representação', 'Reclamação'], itens: [
      { q: 'Pedir um direito seu', r: 1, e: 'O interesse é próprio.' }, { q: 'Denunciar um desvio', r: 0, e: 'É a denúncia de irregularidade.' }] },
    { id: 'zg-j3', tipo: 'liga', t: 'Quem faz?', op: ['Congresso', 'TCU'], itens: [
      { q: 'Julga as contas do presidente', r: 0, e: 'O TCU só dá o parecer.' }, { q: 'Julga as contas do diretor de uma autarquia', r: 1, e: 'É a regra para os demais.' }] },
    { id: 'zg-j4', tipo: 'liga', t: 'Quem susta primeiro?', op: ['Congresso', 'TCU'], itens: [
      { q: 'Contrato ilegal', r: 0, e: 'A Constituição reserva ao Congresso.' }, { q: 'Ato ilegal não corrigido', r: 1, e: 'Ele susta e comunica.' }] },
    { id: 'zg-j5', tipo: 'liga', t: 'Qual ação?', op: ['Habeas data', 'Mandado de segurança', 'Ação popular'], itens: [
      { q: 'O cidadão quer anular a venda lesiva de um parque', r: 2, e: 'Protege o patrimônio público.' }, { q: 'Ver os próprios dados em um cadastro público', r: 0, e: 'São dados da pessoa.' }, { q: 'O órgão negou uma licença, e há prova pronta do direito', r: 1, e: 'O direito é líquido e certo.' }] }
  ],
  fonte: {
    c70: { r: 'CF, art. 70, caput', u: C, t: 'Artigo 70. A fiscalização contábil, financeira, orçamentária, operacional e patrimonial da União e das entidades da administração direta e indireta, quanto à <b>legalidade, legitimidade, economicidade</b>, aplicação das subvenções e renúncia de receitas, será exercida pelo <b>Congresso Nacional</b>, mediante controle <b>externo</b>, e pelo sistema de controle <b>interno</b> de cada Poder.' },
    c71: { r: 'CF, art. 71, I a III', u: C, t: 'Artigo 71. O controle externo, a cargo do Congresso Nacional, será exercido com o <b>auxílio</b> do Tribunal de Contas da União, ao qual compete: I - <b>apreciar</b> as contas prestadas anualmente pelo Presidente da República, mediante <b>parecer prévio</b> que deverá ser elaborado em <b>sessenta dias</b> a contar de seu recebimento; II - <b>julgar</b> as contas dos administradores e demais responsáveis por dinheiros, bens e valores públicos […]; III - apreciar, para fins de <b>registro</b>, a legalidade dos atos de admissão de pessoal […], <b>excetuadas as nomeações para cargo de provimento em comissão</b>, bem como a das concessões de aposentadorias, reformas e pensões […]' },
    c71p: { r: 'CF, art. 71, IX, X e §§ 1º a 3º', u: C, t: 'IX - assinar prazo para que o órgão ou entidade adote as providências necessárias ao exato cumprimento da lei, se verificada ilegalidade; X - <b>sustar</b>, se não atendido, a execução do <b>ato</b> impugnado, comunicando a decisão à Câmara dos Deputados e ao Senado Federal; […] § 1º No caso de <b>contrato</b>, o ato de sustação será adotado diretamente pelo <b>Congresso Nacional</b> […]. § 2º Se o Congresso Nacional ou o Poder Executivo, no prazo de <b>noventa dias</b>, não efetivar as medidas previstas no parágrafo anterior, o Tribunal decidirá a respeito. § 3º As decisões do Tribunal de que resulte imputação de débito ou multa terão eficácia de <b>título executivo</b>.' },
    c74: { r: 'CF, art. 74, §§ 1º e 2º', u: C, t: '§ 1º Os responsáveis pelo controle interno, ao tomarem conhecimento de qualquer irregularidade ou ilegalidade, dela darão ciência ao Tribunal de Contas da União, sob pena de <b>responsabilidade solidária</b>. § 2º Qualquer <b>cidadão, partido político, associação ou sindicato</b> é parte legítima para, na forma da lei, <b>denunciar</b> irregularidades ou ilegalidades perante o Tribunal de Contas da União.' },
    c49: { r: 'CF, art. 49, III e IX', u: C, t: 'III - <b>autorizar</b> o Presidente e o Vice-Presidente da República a se ausentarem do País, quando a ausência exceder a <b>quinze dias</b>; […] IX - <b>julgar anualmente as contas</b> prestadas pelo Presidente da República e apreciar os relatórios sobre a execução dos planos de governo;' },
    c5: { r: 'CF, art. 5º, XXXV, LXIX e LXXIII', u: C, t: 'XXXV - a lei <b>não excluirá da apreciação do Poder Judiciário</b> lesão ou ameaça a direito; […] LXIX - conceder-se-á <b>mandado de segurança</b> para proteger direito <b>líquido e certo</b>, não amparado por "habeas-corpus" ou "habeas-data" […]; LXXIII - qualquer <b>cidadão</b> é parte legítima para propor <b>ação popular</b> que vise a anular ato lesivo ao patrimônio público […], à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, <b>salvo comprovada má-fé</b>, isento de custas judiciais e do ônus da sucumbência;' },
    m23: { r: 'Lei 12.016/2009, art. 23', u: M, t: 'Artigo 23. O direito de requerer mandado de segurança extinguir-se-á decorridos <b>120 (cento e vinte) dias</b>, contados da ciência, pelo interessado, do ato impugnado.' }
  },
  lei: [['c74'], [], ['c70', 'c49'], ['c71', 'c71p'], ['c5', 'm23']],
  subs: [['tip', 'Tipos de controle'], ['adm', 'Controle administrativo'], ['leg', 'Controle legislativo'], ['tri', 'Tribunal de Contas'], ['jud', 'Controle judicial']],
  tec: [],
  cards: [
    { id: 'zg-c1', f: 'Controle interno × externo?', v: '• Interno: <b>mesmo</b> Poder<br>• Externo: <b>outro</b> Poder' },
    { id: 'zg-c2', f: 'Hierárquico × finalístico?', v: '• Hierárquico: <b>amplo</b><br>• Finalístico: limitado, exige <b>lei</b>' },
    { id: 'zg-c3', f: 'Controle interno não avisou o TCU: e aí?', v: 'Responde de forma <b>solidária</b>' },
    { id: 'zg-c4', f: 'Representação × reclamação?', v: '• Representação: <b>denúncia</b><br>• Reclamação: <b>direito próprio</b>' },
    { id: 'zg-c5', f: 'Recurso hierárquico próprio × impróprio?', v: '• Próprio: ao <b>superior</b><br>• Impróprio: sem hierarquia, exige <b>lei</b>' },
    { id: 'zg-c6', f: 'É preciso esgotar a via administrativa?', v: 'Em regra, <b>não</b>' },
    { id: 'zg-c7', f: 'Quem exerce o controle externo?', v: 'O <b>Congresso</b><br>Com auxílio do <b>TCU</b>' },
    { id: 'zg-c8', f: 'O que é economicidade?', v: 'Relação entre <b>custo e benefício</b>' },
    { id: 'zg-c9', f: 'Contas do presidente: quem julga?', v: 'O <b>Congresso</b><br>O TCU só <b>aprecia</b>' },
    { id: 'zg-c10', f: 'Contas do prefeito: quem julga?', v: 'A <b>Câmara Municipal</b><br>O parecer só cai por <b>2/3</b>' },
    { id: 'zg-c11', f: 'Sustar ato × sustar contrato?', v: '• Ato: <b>TCU</b><br>• Contrato: <b>Congresso</b>' },
    { id: 'zg-c12', f: 'O TCU registra qual ato de pessoal?', v: 'Admissão e <b>aposentadoria</b><br>Menos cargo em <b>comissão</b>' },
    { id: 'zg-c13', f: 'O juiz pode revogar ato do Executivo?', v: '<b>Não</b><br>Só <b>anula</b> o ilegal' },
    { id: 'zg-c14', f: 'Mandado de segurança: objeto e prazo?', v: '• Direito <b>líquido e certo</b><br>• <b>120 dias</b>' },
    { id: 'zg-c15', f: 'Quem propõe ação popular?', v: 'Só o <b>cidadão</b><br>Empresa não' }
  ],
  questoes: [
    { id: 'zg-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 2, k: 'zg-c1', pg: 'c', q: 'O controle que o Congresso Nacional exerce sobre um ministério é interno.', gab: 'E', x: ['interno', 'externo'], com: '<b>O correto seria:</b> ele vem de <b>outro Poder</b>.' },
    { id: 'zg-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tip', d: 3, k: 'zg-c3', l: ['c74'], pg: 't', q: 'O responsável pelo controle interno que omite do Tribunal de Contas uma irregularidade responde de forma subsidiária.', gab: 'E', x: ['subsidiária', 'solidária'], com: '<b>O correto seria:</b> ele responde <b>junto</b> com quem praticou a irregularidade.' },
    { id: 'zg-ce03', b: 'Cebraspe', tipo: 'CE', s: 'adm', d: 3, k: 'zg-c5', q: 'O recurso hierárquico impróprio é dirigido a autoridade sem relação de hierarquia com quem decidiu e depende de previsão em lei.', gab: 'C', com: 'O <b>próprio</b> vai ao superior, no mesmo órgão.' },
    { id: 'zg-ce04', b: 'Cebraspe', tipo: 'CE', s: 'adm', d: 3, k: 'zg-c6', l: ['c5'], pg: 'r', q: 'Em regra, o particular precisa esgotar a via administrativa antes de recorrer ao Poder Judiciário.', gab: 'E', x: ['precisa', 'não precisa'], com: '<b>O correto seria:</b> uma exceção é a <b>Justiça Desportiva</b>.' },
    { id: 'zg-ce05', b: 'Cebraspe', tipo: 'CE', s: 'leg', d: 3, k: 'zg-c8', l: ['c70'], q: 'O controle da economicidade avalia a relação entre o custo e o benefício do gasto público.', gab: 'C', com: 'É um dos critérios do <b>art. 70</b> da Constituição.' },
    { id: 'zg-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tri', d: 3, k: 'zg-c9', l: ['c71'], pg: 'i', q: 'Compete ao Tribunal de Contas da União julgar as contas anuais do presidente da República.', gab: 'E', x: ['julgar', 'apreciar, com parecer prévio,'], com: '<b>O correto seria:</b> quem julga é o <b>Congresso Nacional</b>.' },
    { id: 'zg-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tri', d: 3, k: 'zg-c12', l: ['c71'], q: 'O Tribunal de Contas não aprecia, para fins de registro, a nomeação para cargo em comissão.', gab: 'C', com: 'Ele aprecia as admissões de <b>pessoal efetivo</b> e as aposentadorias.' },
    { id: 'zg-ce08', b: 'Cebraspe', tipo: 'CE', s: 'jud', d: 2, k: 'zg-c13', q: 'O Poder Judiciário pode anular ato discricionário ilegal, mas não revogar ato do Poder Executivo.', gab: 'C', com: 'A revogação envolve o <b>mérito</b>.' },
    { id: 'zg-ce09', b: 'Cebraspe', tipo: 'CE', s: 'jud', d: 3, k: 'zg-c15', l: ['c5'], pg: 'x', q: 'A ação popular pode ser proposta por qualquer pessoa física ou jurídica.', gab: 'E', x: ['qualquer pessoa física ou jurídica', 'qualquer cidadão'], com: '<b>O correto seria:</b> o cidadão é quem tem <b>direitos políticos</b>.' },
    { id: 'zg-fgv01', b: 'FGV', tipo: 'ME', s: 'tri', d: 3, k: 'zg-c11', l: ['c71p'], pg: 'cccc-', q: 'O TCU encontrou ilegalidade em um contrato de um ministério. Segundo a Constituição, a sustação do contrato cabe, em primeiro lugar:',
      alt: ['à Controladoria-Geral da União;', 'ao próprio TCU, de imediato;', 'ao Supremo Tribunal Federal;', 'ao Ministério Público;', 'ao Congresso Nacional.'], gab: 4, com: 'O tribunal só decide se nada for feito em <b>90 dias</b>.', ex: ['Ela é controle interno do Executivo.', 'Isso vale para os atos, e não para os contratos.', 'A Constituição não lhe dá essa tarefa.', 'Ele não susta contratos.', ''] },
    { id: 'zg-fgv02', b: 'FGV', tipo: 'ME', s: 'tri', d: 3, k: 'zg-c10', pg: 'cc-cc', q: 'O tribunal de contas deu parecer pela rejeição das contas de um prefeito. Dos 15 vereadores, 9 votaram contra o parecer. O resultado é que o parecer:',
      alt: ['cai, pois houve maioria simples;', 'cai, pois houve maioria absoluta;', 'prevalece, pois faltou um voto;', 'não precisa ser votado;', 'é enviado ao Congresso Nacional.'], gab: 2, com: '2/3 de 15 são <b>10</b> vereadores.', ex: ['São exigidos dois terços.', 'São exigidos dois terços.', '', 'Quem julga é a Câmara Municipal.', 'O julgamento é da Câmara Municipal.'] },
    { id: 'zg-fgv03', b: 'FGV', tipo: 'ME', s: 'jud', d: 3, k: 'zg-c14', l: ['c5', 'm23'], pg: '-cccc', q: 'Uma candidata aprovada dentro das vagas teve a posse negada sem motivo legal. Ela tem todos os documentos e soube da negativa há 30 dias. A ação mais adequada é:',
      alt: ['o mandado de segurança;', 'o <i>habeas corpus</i>;', 'o <i>habeas data</i>;', 'a ação popular;', 'a reclamação trabalhista.'], gab: 0, com: 'O direito é <b>líquido e certo</b>, com prova pronta.', ex: ['', 'Ele protege a liberdade de ir e vir.', 'Ele protege dados da própria pessoa.', 'Ela protege o patrimônio de todos.', 'O vínculo é de cargo público.'] },
    { id: 'zg-fgv04', b: 'FGV', tipo: 'ME', s: 'jud', d: 3, k: 'zg-c14', l: ['m23'], pg: 'ccc-c', q: 'Uma empresa soube da cassação da sua licença em 2 de janeiro e só em 20 de julho do mesmo ano quis entrar com mandado de segurança contra esse ato. A empresa:',
      alt: ['pode usá-lo, pois o prazo é de um ano;', 'pode usá-lo, pois não há prazo;', 'não pode, pois só pessoa física o usa;', 'não pode usá-lo, mas pode tentar outra ação judicial;', 'não pode, e também perdeu qualquer outra ação.'], gab: 3, com: 'Passaram mais de <b>120 dias</b>.', ex: ['O prazo é menor.', 'A lei fixa prazo.', 'Empresa também pode usar.', '', 'Outras ações continuam possíveis.'] },
    { id: 'zg-fgv05', b: 'FGV', tipo: 'ME', s: 'adm', d: 3, k: 'zg-c4', pg: 'c-ccc', q: 'Uma servidora descobriu que o colega desvia combustível do órgão e quer comunicar o fato à chefia. O meio administrativo adequado é:',
      alt: ['o pedido de reconsideração;', 'a representação;', 'a reclamação;', 'o recurso hierárquico;', 'o mandado de segurança.'], gab: 1, com: 'Ela <b>denuncia</b> uma irregularidade.', ex: ['Ele pede nova decisão à mesma autoridade.', '', 'Ela defende direito próprio.', 'Ele ataca uma decisão já tomada.', 'Ele é ação judicial.'] },
    { id: 'zg-fgv06', b: 'FGV', tipo: 'ME', s: 'tip', d: 3, k: 'zg-c2', pg: 'cccc-', q: 'Um ministério quer rever todos os atos de uma autarquia, como se ela fosse um dos seus órgãos. Isso não é possível, pois o controle sobre a autarquia é:',
      alt: ['hierárquico e amplo;', 'judicial;', 'popular;', 'inexistente;', 'finalístico e limitado à previsão da lei.'], gab: 4, com: 'Entre eles há <b>vinculação</b>, e não hierarquia.', ex: ['Ele existe dentro da mesma pessoa jurídica.', 'O ministério não é órgão do Judiciário.', 'Ele é exercido pelos cidadãos.', 'A autarquia também é controlada.', ''] },
    { id: 'zg-fgv07', b: 'FGV', tipo: 'ME', s: 'leg', d: 3, k: 'zg-c7', l: ['c49'], pg: 'cc-cc', q: 'O presidente da República pretende passar 20 dias em viagem ao exterior. Segundo a Constituição, ele:',
      alt: ['precisa de autorização do TCU;', 'precisa de autorização do STF;', 'precisa de autorização do Congresso Nacional;', 'pode viajar sem autorização;', 'não pode viajar em nenhum caso.'], gab: 2, com: 'O limite sem autorização é de <b>15 dias</b>.', ex: ['A Constituição não prevê isso.', 'A Constituição não prevê isso.', '', 'A viagem passa de 15 dias.', 'A viagem é possível, com autorização.'] },
    { id: 'zg-fcc01', b: 'FCC', tipo: 'ME', s: 'leg', d: 2, k: 'zg-c7', l: ['c71'], pg: '-cccc', q: 'O controle externo federal é exercido pelo',
      alt: ['Congresso Nacional, com o auxílio do Tribunal de Contas da União.', 'Ministério Público, com o auxílio da polícia.', 'Senado Federal, com o auxílio do STF.', 'Tribunal de Contas da União, sozinho.', 'presidente da República.'], gab: 0, com: 'O TCU presta <b>auxílio</b>.', ex: ['', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.', 'Ele auxilia o titular do controle.', 'Ele é controlado.'] },
    { id: 'zg-fcc02', b: 'FCC', tipo: 'ME', s: 'tri', d: 2, k: 'zg-c9', l: ['c71'], pg: 'ccc-c', q: 'As contas do diretor de uma autarquia federal são julgadas',
      alt: ['pelo Congresso Nacional.', 'pelo Supremo Tribunal Federal.', 'pelo presidente da República.', 'pelo Tribunal de Contas da União.', 'pelo ministro da área.'], gab: 3, com: 'A regra vale para os <b>demais administradores</b>.', ex: ['Ele julga as contas do presidente.', 'A Constituição não prevê isso.', 'Ele não julga contas.', '', 'O controle dele é outro.'] },
    { id: 'zg-fcc03', b: 'FCC', tipo: 'ME', s: 'tri', d: 3, k: 'zg-c11', l: ['c71p'], pg: 'c-ccc', q: 'As decisões do Tribunal de Contas que impõem multa ou débito têm eficácia de',
      alt: ['sentença criminal.', 'título executivo.', 'parecer sem força.', 'recomendação.', 'lei.'], gab: 1, com: 'Podem ser <b>cobradas</b> diretamente na Justiça.', ex: ['O tribunal não julga crimes.', '', 'Elas obrigam o responsável.', 'Elas obrigam o responsável.', 'O tribunal não edita leis.'] },
    { id: 'zg-fcc04', b: 'FCC', tipo: 'ME', s: 'adm', d: 2, k: 'zg-c4', pg: 'cccc-', q: 'O meio pelo qual o administrado pede à Administração o reconhecimento de um direito próprio é a',
      alt: ['sustação.', 'representação.', 'avocação.', 'sindicância.', 'reclamação.'], gab: 4, com: 'Na <b>representação</b>, a pessoa denuncia.', ex: ['Ela suspende ato ou contrato.', 'Ela serve para denunciar irregularidade.', 'Ela é ato do superior hierárquico.', 'Ela apura faltas de servidores.', ''] },
    { id: 'zg-fcc05', b: 'FCC', tipo: 'ME', s: 'jud', d: 2, k: 'zg-c13', pg: 'cc-cc', q: 'O Poder Judiciário, ao controlar os atos do Poder Executivo, pode',
      alt: ['revogar o ato inconveniente.', 'escolher a melhor política pública.', 'anular o ato ilegal.', 'trocar o mérito do ato.', 'agir sem que ninguém peça.'], gab: 2, com: 'O controle é de <b>legalidade</b>.', ex: ['A revogação cabe a quem praticou o ato.', 'Essa escolha é do Executivo.', '', 'O mérito é da Administração.', 'O juiz precisa ser provocado.'] },
    { id: 'zg-fcc06', b: 'FCC', tipo: 'ME', s: 'tip', d: 2, k: 'zg-c3', l: ['c74'], pg: '-cccc', q: 'Pode denunciar irregularidades ao Tribunal de Contas da União',
      alt: ['qualquer cidadão, partido, associação ou sindicato.', 'só o Ministério Público.', 'só o servidor público.', 'só o parlamentar.', 'só quem sofreu o prejuízo.'], gab: 0, com: 'É uma forma de controle <b>popular</b>.', ex: ['', 'A Constituição é mais ampla.', 'A Constituição é mais ampla.', 'A Constituição é mais ampla.', 'A Constituição não exige isso.'] },
    { id: 'zg-fcc07', b: 'FCC', tipo: 'ME', s: 'jud', d: 3, k: 'zg-c15', l: ['c5'], pg: 'ccc-c', q: 'O autor da ação popular, salvo comprovada má-fé, fica',
      alt: ['obrigado a pagar o dobro das custas.', 'obrigado a depositar garantia.', 'proibido de desistir.', 'isento de custas judiciais e do ônus da sucumbência.', 'livre de provar o que alega.'], gab: 3, com: 'A regra <b>incentiva</b> o cidadão a fiscalizar.', ex: ['A Constituição diz o contrário.', 'A Constituição não exige isso.', 'A Constituição não trata disso.', '', 'A isenção é só de custos.'] },
    { id: 'zg-fcc08', b: 'FCC', tipo: 'ME', s: 'tip', d: 1, k: 'zg-c1', pg: 'c-ccc', q: 'O controle feito por um órgão sobre outro do mesmo Poder é chamado de',
      alt: ['externo.', 'interno.', 'popular.', 'judicial.', 'parlamentar.'], gab: 1, com: 'Exemplo: a <b>CGU</b> e um ministério.', ex: ['Ele vem de outro Poder.', '', 'Ele vem da sociedade.', 'Ele vem do Judiciário.', 'Ele vem do Legislativo.'] }
  ]
});
})();

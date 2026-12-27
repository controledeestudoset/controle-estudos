/* Central de Estudos — Direito Constitucional › Poder Judiciário. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm';
centralAdd({
  id: 'const-judiciario', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Constituição, arts. 92 a 114 (com a EC 143, de dezembro de 2026, nos precatórios), conferidos no Planalto; explicações em resumo nosso, conferidas em material de estudo; casos e questões próprios',
  resumo: [
    { t: '🏛️ Quem faz parte', ini: 'o Judiciário resolve conflitos. Ele tem vários tribunais, cada um com uma área.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tribunal</th><th>Membros</th><th>Função principal</th></tr></thead><tbody>
      <tr><td><b>STF</b></td><td><b>11</b></td><td>Guardar a <b>Consti&shy;tuição</b></td></tr>
      <tr><td><b>STJ</b></td><td>No mínimo <b>33</b></td><td>Guardar a <b>lei federal</b></td></tr>
      <tr><td><b>TST</b></td><td><b>27</b></td><td>Área do <b>trabalho</b></td></tr>
      <tr><td><b>CNJ</b></td><td><b>15</b></td><td><b>Fiscalizar</b> o Judiciário</td></tr></tbody></table></div>
      <p><b>CNJ é do Judiciário, mas não julga processos.</b> Ele cuida da parte <b>administrativa</b>.</p>
      <p><b>Não são do Judiciário:</b> tribunal de <b>contas</b>, Ministério Público e Defensoria.</p>
      <p><b>Quinto constitucional:</b> <b>1/5</b> das vagas dos tribunais dos estados, do DF e dos regionais federais vai para <b>advogados</b> e membros do <b>Ministério Público</b>, com mais de <b>10 anos</b> na carreira.</p>
      <p><b>No STJ, é 1/3</b>, e não 1/5.</p>` },
    { t: '🛡️ Garantias e proibições do juiz', ini: 'o juiz precisa decidir sem medo e sem interesse. Por isso, tem garantias e proibições.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Garantia</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Vitali&shy;ciedade</b></td><td>Só perde o cargo por <b>sentença final</b>; no 1º grau, vem após <b>2 anos</b></td></tr>
      <tr><td><b>Inamo&shy;vibilidade</b></td><td>Não é removido, salvo <b>interesse público</b>, por maioria absoluta do tribunal ou do CNJ</td></tr>
      <tr><td><b>Irredu&shy;tibilidade</b></td><td>O salário não cai</td></tr></tbody></table></div>
      <p><b>O juiz não pode:</b></p>
      <ul><li>ter outro cargo, salvo <b>um</b> de <b>professor</b>;</li><li>receber custas ou participação em processo;</li><li>ter atividade <b>político-partidária</b>;</li><li>advogar onde julgava, por <b>3 anos</b> depois de sair (<b>quarentena</b>).</li></ul>
      <p><b>Para entrar:</b> concurso e <b>3 anos</b> de atividade jurídica.</p>
      <p><b>Julgamentos</b> são <b>públicos</b>, e as decisões precisam de <b>motivos</b>. Sem eles, são nulas.</p>
      <p><b>Declarar uma lei inconstitucional:</b> o tribunal precisa da <b>maioria absoluta</b> (reserva de plenário).</p>` },
    { t: '⚖️ Supremo Tribunal Federal', ini: 'o STF dá a última palavra sobre a Constituição.', h: `
      <p><b>11 ministros</b> natos, com mais de <b>35</b> e menos de <b>70</b> anos. O presidente nomeia, e o <b>Senado</b> aprova por <b>maioria absoluta</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Quem</th><th>Crime comum</th><th>Respon&shy;sabilidade</th></tr></thead><tbody>
      <tr><td><b>Presidente</b> e vice</td><td>STF</td><td><b>Senado</b></td></tr>
      <tr><td><b>Ministro</b> de Estado</td><td>STF</td><td>STF*</td></tr>
      <tr><td><b>Deputado e senador</b></td><td>STF</td><td>–</td></tr>
      <tr><td><b>Governador</b></td><td><b>STJ</b></td><td>–</td></tr></tbody></table></div>
      <p>* Se o crime do ministro for ligado ao do presidente, quem julga é o <b>Senado</b>.</p>
      <p><b>Recurso extraordinário:</b> quando a decisão fere a <b>Constituição</b>. Exige <b>repercussão geral</b>, que só é recusada por <b>2/3</b> dos ministros.</p>
      <p><b>Súmula vinculante:</b></p>
      <ul><li><b>2/3</b> dos ministros, depois de várias decisões iguais;</li><li>obriga os <b>outros juízes</b> e a <b>Administração</b> de todos os entes;</li><li>não obriga o <b>Legislativo</b> ao fazer leis;</li><li>quem descumpre sofre <b>reclamação</b> no STF.</li></ul>` },
    { t: '🏢 STJ e as outras Justiças', ini: 'cada tipo de processo tem o seu lugar.', h: `
      <p><b>Recurso especial (STJ):</b> quando a decisão fere <b>lei federal</b> ou diverge de outro tribunal.</p>
      <p><b>STJ também:</b> julga <b>governador</b> por crime comum e <b>homologa sentença estrangeira</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Justiça</th><th>Julga</th></tr></thead><tbody>
      <tr><td><b>Federal</b></td><td>Causas da <b>União</b>, de autarquia e de <b>empresa pública</b> federal</td></tr>
      <tr><td><b>Estadual</b></td><td>O que <b>sobra</b>, e as causas de <b>sociedade de economia mista</b></td></tr>
      <tr><td><b>Do trabalho</b></td><td>Relação de <b>trabalho</b>, greve e sindicato</td></tr></tbody></table></div>
      <p><b>Fora da Justiça Federal,</b> mesmo com a União: <b>falência</b>, acidente de trabalho, causa eleitoral e trabalhista.</p>
      <p><b>Caixa</b> é empresa pública: Justiça <b>Federal</b>. <b>Banco do Brasil</b> é economia mista: Justiça <b>Estadual</b>.</p>` },
    { t: '📬 CNJ e precatórios', ini: 'o CNJ vigia os tribunais. E o precatório é a fila de quem ganhou uma ação contra o governo.', h: `
      <p><b>CNJ:</b> <b>15</b> membros, mandato de <b>2 anos</b>, <b>uma</b> recondução. Quem preside é o presidente do <b>STF</b>.</p>
      <p><b>O CNJ controla</b> a parte administrativa e financeira e os <b>deveres dos juízes</b>. Ele <b>não</b> muda sentença nem controla o <b>STF</b>.</p>
      <p><b>Precatório:</b> pago por <b>ordem de chegada</b>, com preferências:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ordem</th><th>Quem</th></tr></thead><tbody>
      <tr><td><b>1º</b></td><td>Dívida <b>alimentar</b> de quem tem <b>60 anos</b>, doença grave ou deficiência, até um limite</td></tr>
      <tr><td><b>2º</b></td><td>As outras dívidas <b>alimen&shy;tares</b> (salário, aposen&shy;tadoria)</td></tr>
      <tr><td><b>3º</b></td><td>As demais</td></tr></tbody></table></div>
      <p><b>Apresentado até 1º de fevereiro:</b> é pago até o fim do <b>ano seguinte</b>.</p>
      <p><b>Pequeno valor (RPV)</b> não entra na fila.</p>
      <p><b>Novo (EC 143/2026):</b> precatórios de valor <b>elevado</b> contra a União passam antes por uma câmara de <b>conciliação</b>.</p>` }
  ],
  bizus: ['CNJ fiscaliza; não julga processos.', 'Vitalício em 2 anos; quarentena de 3.', 'Súmula vinculante: 2/3, e não alcança o legislador.', 'Extraordinário é da Constituição; especial é da lei federal.', 'Até 1º de fevereiro, paga no ano seguinte.'],
  jogos: [
    { id: 'zs-j1', tipo: 'liga', t: 'É do Poder Judiciário?', op: ['É', 'Não é'], itens: [
      { q: 'Tribunal de Contas da União', r: 1, e: 'Ele auxilia o Legislativo.' }, { q: 'Conselho Nacional de Justiça', r: 0, e: 'Está no art. 92.' }] },
    { id: 'zs-j2', tipo: 'liga', t: 'O juiz pode?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Ser filiado e fazer campanha', r: 1, e: 'Atividade partidária é vedada.' }, { q: 'Dar aulas em uma faculdade', r: 0, e: 'É a exceção do magistério.' }] },
    { id: 'zs-j3', tipo: 'liga', t: 'A súmula vinculante obriga?', op: ['Obriga', 'Não obriga'], itens: [
      { q: 'O Congresso, ao fazer uma lei', r: 1, e: 'O legislador é livre.' }, { q: 'Uma prefeitura', r: 0, e: 'Alcança a Administração de todos os entes.' }] },
    { id: 'zs-j4', tipo: 'liga', t: 'Qual Justiça?', op: ['Federal', 'Estadual'], itens: [
      { q: 'Ação de cliente contra o Banco do Brasil', r: 1, e: 'É sociedade de economia mista.' }, { q: 'Ação de cliente contra a Caixa', r: 0, e: 'É empresa pública federal.' }] },
    { id: 'zs-j5', tipo: 'liga', t: 'Quem recebe primeiro?', op: ['Recebe antes', 'Recebe depois'], itens: [
      { q: 'Dívida de uma obra', r: 1, e: 'Não é alimentar.' }, { q: 'Salário atrasado de servidor', r: 0, e: 'É dívida alimentar.' }] }
  ],
  fonte: {
    j92: { r: 'CF, art. 92, caput', u: C, t: 'Artigo 92. São órgãos do Poder Judiciário: I - o <b>Supremo Tribunal Federal</b>; I-A - o <b>Conselho Nacional de Justiça</b>; II - o <b>Superior Tribunal de Justiça</b>; II-A - o Tribunal Superior do Trabalho; III - os Tribunais Regionais Federais e Juízes Federais; IV - os Tribunais e Juízes do Trabalho; V - os Tribunais e Juízes Eleitorais; VI - os Tribunais e Juízes Militares; VII - os Tribunais e Juízes dos Estados e do Distrito Federal e Territórios.' },
    j93: { r: 'CF, arts. 93, I e IX, 94 e 97', u: C, t: 'I - ingresso na carreira, cujo cargo inicial será o de juiz substituto, mediante concurso público de provas e títulos […], exigindo-se do bacharel em direito, no mínimo, <b>três anos de atividade jurídica</b> […]; IX - todos os julgamentos dos órgãos do Poder Judiciário serão <b>públicos</b>, e <b>fundamentadas</b> todas as decisões, <b>sob pena de nulidade</b> […]. Artigo 94. <b>Um quinto</b> dos lugares dos Tribunais Regionais Federais, dos Tribunais dos Estados, e do Distrito Federal e Territórios será composto de membros, do <b>Ministério Público</b>, com mais de dez anos de carreira, e de <b>advogados</b> […] com mais de dez anos de efetiva atividade profissional […]. Artigo 97. Somente pelo voto da <b>maioria absoluta</b> de seus membros ou dos membros do respectivo órgão especial poderão os tribunais declarar a <b>inconstitucionalidade</b> de lei ou ato normativo do Poder Público.' },
    j95: { r: 'CF, art. 95', u: C, t: 'Artigo 95. Os juízes gozam das seguintes garantias: I - <b>vitaliciedade</b>, que, no primeiro grau, só será adquirida após <b>dois anos</b> de exercício […]; II - <b>inamovibilidade</b>, salvo por motivo de interesse público, na forma do art. 93, VIII; III - <b>irredutibilidade</b> de subsídio […]. Parágrafo único. Aos juízes é vedado: I - exercer, ainda que em disponibilidade, outro cargo ou função, <b>salvo uma de magistério</b>; II - receber, a qualquer título ou pretexto, custas ou participação em processo; III - dedicar-se à atividade <b>político-partidária</b>; […] V - exercer a advocacia no juízo ou tribunal do qual se afastou, antes de decorridos <b>três anos</b> do afastamento do cargo por aposentadoria ou exoneração.' },
    j102: { r: 'CF, arts. 101 e 102, I, b, III, a, e § 3º', u: C, t: 'Artigo 101. O Supremo Tribunal Federal compõe-se de <b>onze Ministros</b>, escolhidos dentre cidadãos com <b>mais de trinta e cinco e menos de setenta</b> anos de idade […]. Parágrafo único. […] nomeados pelo Presidente da República, depois de aprovada a escolha pela <b>maioria absoluta do Senado</b> Federal. Artigo 102 […] I - processar e julgar, originariamente: […] b) nas infrações penais <b>comuns</b>, o Presidente da República, o Vice-Presidente, os membros do Congresso Nacional, seus próprios Ministros e o Procurador-Geral da República; […] III - julgar, mediante <b>recurso extraordinário</b>, as causas decididas em única ou última instância, quando a decisão recorrida: a) contrariar dispositivo desta <b>Constituição</b>; […] § 3º No recurso extraordinário o recorrente deverá demonstrar a <b>repercussão geral</b> […], somente podendo recusá-lo pela manifestação de <b>dois terços</b> de seus membros.' },
    j103: { r: 'CF, art. 103-A, caput e § 3º', u: C, t: 'Artigo 103-A. O Supremo Tribunal Federal poderá, de ofício ou por provocação, mediante decisão de <b>dois terços</b> dos seus membros, após <b>reiteradas decisões</b> sobre matéria constitucional, aprovar súmula que […] terá <b>efeito vinculante</b> em relação aos <b>demais órgãos do Poder Judiciário e à administração pública</b> direta e indireta, nas esferas federal, estadual e municipal […]. § 3º Do ato administrativo ou decisão judicial que contrariar a súmula aplicável […], caberá <b>reclamação</b> ao Supremo Tribunal Federal […]' },
    j105: { r: 'CF, arts. 104, caput, e 105, I, a e i, e III', u: C, t: 'Artigo 104. O Superior Tribunal de Justiça compõe-se de, no mínimo, <b>trinta e três</b> Ministros. […] Artigo 105 […] I - processar e julgar, originariamente: a) nos crimes comuns, os <b>Governadores</b> dos Estados e do Distrito Federal […]; i) a <b>homologação de sentenças estrangeiras</b> […]; III - julgar, em <b>recurso especial</b>, as causas decididas […] quando a decisão recorrida: a) contrariar tratado ou <b>lei federal</b>, ou negar-lhes vigência; […] c) der a lei federal interpretação <b>divergente</b> da que lhe haja atribuído outro tribunal.' },
    j109: { r: 'CF, arts. 109, I, e 114, I e II', u: C, t: 'Artigo 109. Aos juízes federais compete processar e julgar: I - as causas em que a <b>União, entidade autárquica ou empresa pública federal</b> forem interessadas […], <b>exceto</b> as de <b>falência</b>, as de acidentes de trabalho e as sujeitas à Justiça Eleitoral e à Justiça do Trabalho; […] Artigo 114. Compete à Justiça do Trabalho processar e julgar: I - as ações oriundas da <b>relação de trabalho</b> […]; II - as ações que envolvam exercício do direito de <b>greve</b>;' },
    j103b: { r: 'CF, art. 103-B, caput e §§ 1º e 4º', u: C, t: 'Artigo 103-B. O Conselho Nacional de Justiça compõe-se de <b>15 (quinze)</b> membros com mandato de <b>2 (dois) anos</b>, admitida 1 (uma) recondução […]. § 1º O Conselho será presidido pelo <b>Presidente do Supremo Tribunal Federal</b> […]. § 4º Compete ao Conselho o controle da atuação <b>administrativa e financeira</b> do Poder Judiciário e do cumprimento dos <b>deveres funcionais dos juízes</b> […]' },
    j100: { r: 'CF, art. 100, caput e §§ 2º, 3º, 5º e 5º-D', u: C, t: 'Artigo 100. Os pagamentos devidos pelas Fazendas Públicas […] em virtude de sentença judiciária, far-se-ão exclusivamente na <b>ordem cronológica</b> de apresentação dos precatórios […]. § 2º Os débitos de natureza alimentícia cujos titulares […] tenham <b>60 (sessenta) anos</b> de idade, ou sejam portadores de <b>doença grave</b>, ou pessoas com <b>deficiência</b> […] serão pagos com preferência sobre todos os demais débitos […]. § 3º O disposto no caput […] <b>não se aplica</b> aos pagamentos de obrigações definidas em leis como de <b>pequeno valor</b> […]. § 5º […] precatórios judiciários apresentados até <b>1º de fevereiro</b>, fazendo-se o pagamento até o <b>final do exercício seguinte</b> […]. § 5º-D. […] os precatórios […] considerados de <b>elevado valor</b> […] serão submetidos à <b>câmara de conciliação</b>, no âmbito do Poder Executivo […]' }
  },
  lei: [['j92', 'j93'], ['j95', 'j93'], ['j102', 'j103'], ['j105', 'j109'], ['j103b', 'j100']],
  subs: [['org', 'Quem faz parte'], ['gar', 'Garantias e proibições'], ['stf', 'Supremo Tribunal Federal'], ['stj', 'STJ e outras Justiças'], ['cnj', 'CNJ e precatórios']],
  tec: [],
  cards: [
    { id: 'zs-c1', f: 'O CNJ é do Judiciário? Ele julga processos?', v: 'É do Judiciário<br><b>Não</b> julga processos' },
    { id: 'zs-c2', f: 'O que é o quinto constitucional?', v: '<b>1/5</b> para advogados e Ministério Público<br>Mais de 10 anos' },
    { id: 'zs-c3', f: 'Vitaliciedade no primeiro grau?', v: 'Depois de <b>2 anos</b>' },
    { id: 'zs-c4', f: 'Quarentena do juiz?', v: '<b>3 anos</b> sem advogar onde julgava' },
    { id: 'zs-c5', f: 'Juiz pode ter outro cargo?', v: 'Só <b>um</b> de magistério' },
    { id: 'zs-c6', f: 'O que é reserva de plenário?', v: '<b>Maioria absoluta</b> do tribunal para declarar lei inconstitucional' },
    { id: 'zs-c7', f: 'Composição do STF?', v: '<b>11</b> ministros<br>Mais de 35 e menos de 70 anos' },
    { id: 'zs-c8', f: 'Quem julga o governador por crime comum?', v: 'O <b>STJ</b>' },
    { id: 'zs-c9', f: 'Recurso extraordinário × especial?', v: '• Extraordinário: <b>Constituição</b>, STF<br>• Especial: <b>lei federal</b>, STJ' },
    { id: 'zs-c10', f: 'Quem a súmula vinculante obriga?', v: 'Demais juízes e a <b>Administração</b><br>Não o legislador' },
    { id: 'zs-c11', f: 'Votos para a súmula vinculante?', v: '<b>2/3</b> do STF' },
    { id: 'zs-c12', f: 'Quem homologa sentença estrangeira?', v: 'O <b>STJ</b>' },
    { id: 'zs-c13', f: 'Caixa × Banco do Brasil: qual Justiça?', v: '• Caixa: <b>Federal</b><br>• Banco do Brasil: <b>Estadual</b>' },
    { id: 'zs-c14', f: 'CNJ: membros e mandato?', v: '<b>15</b> membros<br><b>2 anos</b>, uma recondução' },
    { id: 'zs-c15', f: 'Quem tem a maior preferência no precatório?', v: 'Dívida alimentar de <b>60 anos</b>, doença grave ou deficiência' },
    { id: 'zs-c16', f: 'Precatório: até quando apresentar?', v: '<b>1º de fevereiro</b><br>Paga até o fim do ano seguinte' },
    { id: 'zs-c17', f: 'Decisão judicial sem motivos?', v: 'É <b>nula</b>' }
  ],
  questoes: [
    { id: 'zs-ce01', b: 'Cebraspe', tipo: 'CE', s: 'org', d: 2, k: 'zs-c1', l: ['j92'], q: 'O Conselho Nacional de Justiça é órgão do Poder Judiciário.', gab: 'C', com: 'Mas ele não julga processos: cuida da parte <b>administrativa</b>.' },
    { id: 'zs-ce02', b: 'Cebraspe', tipo: 'CE', s: 'org', d: 3, k: 'zs-c2', l: ['j93'], pg: 't', q: 'Um terço dos lugares dos Tribunais Regionais Federais é reservado a advogados e a membros do Ministério Público.', gab: 'E', x: ['Um terço', 'Um quinto'], com: '<b>O correto seria:</b> um terço é a fração do <b>STJ</b>.' },
    { id: 'zs-ce03', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'zs-c3', l: ['j95'], q: 'O juiz de primeiro grau adquire a vitaliciedade depois de dois anos de exercício.', gab: 'C', com: 'Depois disso, só perde o cargo por <b>sentença</b> definitiva.' },
    { id: 'zs-ce04', b: 'Cebraspe', tipo: 'CE', s: 'gar', d: 3, k: 'zs-c4', l: ['j95'], pg: 'k', q: 'O juiz aposentado não pode advogar no tribunal do qual se afastou antes de decorridos dois anos.', gab: 'E', x: ['dois', 'três'], com: '<b>O correto seria:</b> é a <b>quarentena</b>.' },
    { id: 'zs-ce05', b: 'Cebraspe', tipo: 'CE', s: 'stf', d: 3, k: 'zs-c10', l: ['j103'], pg: 'x', q: 'A súmula vinculante obriga o Congresso Nacional quando ele faz uma lei.', gab: 'E', x: ['obriga', 'não obriga'], com: '<b>O correto seria:</b> ela alcança os demais juízes e a <b>Administração</b>.' },
    { id: 'zs-ce06', b: 'Cebraspe', tipo: 'CE', s: 'stf', d: 3, k: 'zs-c6', l: ['j93'], q: 'Um tribunal só pode declarar uma lei inconstitucional pelo voto da maioria absoluta de seus membros ou dos membros do seu órgão especial.', gab: 'C', com: 'É a <b>reserva de plenário</b>.' },
    { id: 'zs-ce07', b: 'Cebraspe', tipo: 'CE', s: 'stj', d: 3, k: 'zs-c12', l: ['j105'], pg: 'c', q: 'Compete ao Supremo Tribunal Federal homologar sentença estrangeira.', gab: 'E', x: ['Supremo Tribunal Federal', 'Superior Tribunal de Justiça'], com: '<b>O correto seria:</b> a tarefa mudou de tribunal com a <b>EC 45/2004</b>.' },
    { id: 'zs-ce08', b: 'Cebraspe', tipo: 'CE', s: 'stj', d: 3, k: 'zs-c13', l: ['j109'], q: 'A ação movida por cliente contra o Banco do Brasil é julgada, em regra, pela Justiça Estadual.', gab: 'C', com: 'Ele é sociedade de <b>economia mista</b>.' },
    { id: 'zs-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cnj', d: 3, k: 'zs-c16', l: ['j100'], q: 'O precatório apresentado até 1º de fevereiro deve ser pago até o final do exercício seguinte.', gab: 'C', com: 'O valor é <b>atualizado</b> no pagamento.' },
    { id: 'zs-fgv01', b: 'FGV', tipo: 'ME', s: 'stj', d: 3, k: 'zs-c8', l: ['j105'], pg: 'ccc-c', q: 'O governador de um estado foi acusado de um crime comum ligado ao cargo. O tribunal que vai julgá-lo é o:',
      alt: ['Tribunal Regional Federal;', 'Supremo Tribunal Federal;', 'Tribunal de Justiça do estado;', 'Superior Tribunal de Justiça;', 'Tribunal de Contas do estado.'], gab: 3, com: 'O foro do governador está no <b>art. 105</b>.', ex: ['Ele não julga o governador.', 'Ele julga o presidente da República.', 'Ele não julga o governador por crime comum.', '', 'Ele não julga crimes.'] },
    { id: 'zs-fgv02', b: 'FGV', tipo: 'ME', s: 'stf', d: 3, k: 'zs-c9', l: ['j102'], pg: 'c-ccc', q: 'A última decisão de um tribunal estadual contrariou de forma direta um artigo da Constituição Federal. A parte que perdeu deve usar:',
      alt: ['o recurso especial, no STJ;', 'o recurso extraordinário, no STF;', 'a ação popular;', 'a reclamação, no CNJ;', 'o recurso extraordinário, no STJ.'], gab: 1, com: 'É preciso mostrar a <b>repercussão geral</b>.', ex: ['Ele trata de lei federal.', '', 'Ela não serve para recorrer.', 'O CNJ não muda decisão judicial.', 'O tribunal é outro.'] },
    { id: 'zs-fgv03', b: 'FGV', tipo: 'ME', s: 'cnj', d: 3, k: 'zs-c1', l: ['j103b'], pg: 'cccc-', q: 'Uma empresa perdeu uma ação e pediu ao Conselho Nacional de Justiça que mudasse a sentença. O pedido:',
      alt: ['deve ser aceito, pois o CNJ é superior ao juiz;', 'deve ser negado, pois o CNJ só cuida do STF;', 'deve ser aceito, se houver erro na sentença;', 'deve ir ao TCU;', 'deve ser negado, pois o CNJ não revê decisão judicial.'], gab: 4, com: 'O caminho é o <b>recurso</b> no próprio Judiciário.', ex: ['Ele não é instância de recurso.', 'O CNJ não controla o STF.', 'O erro se corrige com recurso.', 'Ele não revê sentença.', ''] },
    { id: 'zs-fgv04', b: 'FGV', tipo: 'ME', s: 'cnj', d: 3, k: 'zs-c15', l: ['j100'], pg: 'cc-cc', q: 'Cinco credores têm precatórios do mesmo ano contra um estado. Dentro do limite legal, a que recebe primeiro é:',
      alt: ['a construtora que fez uma ponte;', 'o servidor de 40 anos, por salários;', 'a aposentada de 70 anos, por proventos atrasados;', 'o fornecedor de remédios;', 'o dono de terreno desapropriado, de 45 anos.'], gab: 2, com: 'A dívida precisa ser <b>alimentar</b>, além da idade.', ex: ['A dívida não é alimentar.', 'Ele vem depois da pessoa idosa.', '', 'A dívida não é alimentar.', 'A dívida não é alimentar.'] },
    { id: 'zs-fgv05', b: 'FGV', tipo: 'ME', s: 'gar', d: 3, k: 'zs-c5', l: ['j95'], pg: '-cccc', q: 'Uma juíza foi convidada para três atividades: dar aula em uma faculdade, ser secretária de estado e dirigir um partido. Ela pode aceitar:',
      alt: ['só a de professora;', 'só a de secretária;', 'as três;', 'a de professora e a do partido;', 'nenhuma.'], gab: 0, com: 'A exceção é <b>uma</b> função de magistério.', ex: ['', 'O cargo é proibido.', 'Duas delas são proibidas.', 'A atividade partidária é proibida.', 'O magistério é permitido.'] },
    { id: 'zs-fgv06', b: 'FGV', tipo: 'ME', s: 'gar', d: 3, k: 'zs-c17', l: ['j93'], pg: 'ccc-c', q: 'Um tribunal negou um pedido com uma única frase: o pedido não merece prosperar. Não explicou nenhum motivo. A decisão é:',
      alt: ['nula, por ter sido pública;', 'válida, pois o tribunal é livre;', 'válida, se foi unânime;', 'nula, por falta de fundamentação;', 'válida, se a parte não reclamar.'], gab: 3, com: 'A parte precisa saber o <b>porquê</b>.', ex: ['A publicidade é a regra.', 'A Constituição exige os motivos.', 'Os votos não substituem os motivos.', '', 'A falta de motivos anula a decisão.'] },
    { id: 'zs-fgv07', b: 'FGV', tipo: 'ME', s: 'stf', d: 3, k: 'zs-c10', l: ['j103'], pg: 'c-ccc', q: 'Uma prefeitura praticou ato contrário a uma súmula vinculante. A pessoa prejudicada pode apresentar ao STF:',
      alt: ['um projeto de lei;', 'uma reclamação;', 'um recurso especial;', 'uma medida provisória;', 'nada, pois a súmula não alcança municípios.'], gab: 1, com: 'O STF pode <b>anular</b> o ato.', ex: ['O STF não recebe projeto.', '', 'Ele é do STJ.', 'Ela é do presidente.', 'Ela alcança todos os entes.'] },
    { id: 'zs-fcc01', b: 'FCC', tipo: 'ME', s: 'stf', d: 2, k: 'zs-c7', l: ['j102'], pg: 'cc-cc', q: 'O Supremo Tribunal Federal é composto de',
      alt: ['9 ministros.', '10 ministros.', '11 ministros.', '15 ministros.', '33 ministros.'], gab: 2, com: 'O <b>Senado</b> aprova os nomes.', ex: ['É o número do TCU.', 'O número é outro.', '', 'É o número de membros do CNJ.', 'É o mínimo do STJ.'] },
    { id: 'zs-fcc02', b: 'FCC', tipo: 'ME', s: 'cnj', d: 2, k: 'zs-c14', l: ['j103b'], pg: 'cccc-', q: 'O Conselho Nacional de Justiça compõe-se de',
      alt: ['11 membros, com mandato de 2 anos.', '14 membros, com mandato de 2 anos.', '15 membros, com mandato de 4 anos.', '15 membros, sem mandato.', '15 membros, com mandato de 2 anos.'], gab: 4, com: 'É presidido pelo presidente do <b>STF</b>.', ex: ['O número é outro.', 'É o número do CNMP.', 'O mandato é menor.', 'Há mandato.', ''] },
    { id: 'zs-fcc03', b: 'FCC', tipo: 'ME', s: 'stf', d: 3, k: 'zs-c11', l: ['j103'], pg: 'cccc-', q: 'A aprovação de súmula vinculante depende de decisão de',
      alt: ['maioria simples do STF.', 'todos os membros do STF.', 'três quintos dos membros do STF.', 'maioria absoluta do CNJ.', 'dois terços dos membros do STF.'], gab: 4, com: 'Exige ainda <b>decisões reiteradas</b> sobre o tema.', ex: ['O número é maior.', 'O número é menor.', 'É o número da emenda, no Congresso.', 'O CNJ não aprova súmula vinculante.', ''] },
    { id: 'zs-fcc04', b: 'FCC', tipo: 'ME', s: 'gar', d: 2, k: 'zs-c3', l: ['j95'], pg: 'cc-cc', q: 'São garantias dos juízes',
      alt: ['vitaliciedade, reeleição e imunidade material.', 'estabilidade, promoção anual e foro no STF.', 'vitaliciedade, inamovibilidade e irredutibilidade de subsídio.', 'inamovibilidade, sigilo e porte de arma.', 'irredutibilidade, licença-prêmio e quinquênio.'], gab: 2, com: 'Elas protegem a <b>independência</b>.', ex: ['Imunidade material é de parlamentar.', 'Essas não são as garantias do art. 95.', '', 'Só a primeira está no art. 95.', 'Só a primeira está no art. 95.'] },
    { id: 'zs-fcc05', b: 'FCC', tipo: 'ME', s: 'stj', d: 2, k: 'zs-c9', l: ['j105'], pg: '-cccc', q: 'O recurso especial é julgado pelo',
      alt: ['Superior Tribunal de Justiça.', 'Tribunal Superior do Trabalho.', 'Conselho Nacional de Justiça.', 'Supremo Tribunal Federal.', 'Tribunal Regional Federal.'], gab: 0, com: 'Ele protege a <b>lei federal</b>.', ex: ['', 'Ele cuida da área trabalhista.', 'Ele não julga recursos.', 'Ele julga o recurso extraordinário.', 'Dele parte o recurso.'] },
    { id: 'zs-fcc06', b: 'FCC', tipo: 'ME', s: 'stj', d: 3, k: 'zs-c13', l: ['j109'], pg: 'ccc-c', q: 'Compete à Justiça Federal julgar a causa em que seja parte',
      alt: ['uma prefeitura, contra um morador.', 'uma sociedade de economia mista federal, contra um cliente.', 'a União, em processo de falência.', 'uma empresa pública federal, contra um cliente.', 'um banco privado, contra um cliente.'], gab: 3, com: 'A regra inclui a União e suas <b>autarquias</b>.', ex: ['É da Justiça Estadual.', 'É da Justiça Estadual.', 'A falência é exceção.', '', 'É da Justiça Estadual.'] },
    { id: 'zs-fcc07', b: 'FCC', tipo: 'ME', s: 'cnj', d: 3, k: 'zs-c15', l: ['j100'], pg: 'c-ccc', q: 'Os pagamentos da Fazenda Pública por precatório seguem, em regra,',
      alt: ['a ordem alfabética dos credores.', 'a ordem cronológica de apresentação.', 'a escolha do governador.', 'a data de nascimento do advogado.', 'o maior valor primeiro.'], gab: 1, com: 'O pequeno valor fica <b>fora</b> da fila.', ex: ['Não é o critério.', '', 'A escolha é proibida.', 'Não é o critério.', 'Não é o critério.'] },
    { id: 'zs-fcc08', b: 'FCC', tipo: 'ME', s: 'org', d: 1, k: 'zs-c1', l: ['j92'], pg: 'cccc-', q: 'Não é órgão do Poder Judiciário',
      alt: ['o juiz eleitoral.', 'o Conselho Nacional de Justiça.', 'o Superior Tribunal de Justiça.', 'o Tribunal Regional Federal.', 'o Tribunal de Contas da União.'], gab: 4, com: 'Ele auxilia o <b>Legislativo</b>.', ex: ['Está no art. 92.', 'Está no art. 92.', 'Está no art. 92.', 'Está no art. 92.', ''] }
  ]
});
})();

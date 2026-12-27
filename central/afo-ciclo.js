/* Central de Estudos — Administração Financeira e Orçamentária › Ciclo e tipos de orçamento. Conteúdo autoral; ids FIXOS. */
(() => {
const CF = 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm', L = 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm', R = 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm';
centralAdd({
  id: 'afo-ciclo', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CF/88, art. 166; ADCT, art. 35, § 2º; Lei 4.320/1964, arts. 32, 77 e 81; e LRF, arts. 8º e 9º, conferidos no Planalto; tipos e técnicas de orçamento, em resumo nosso, conferidos em material de estudo; situações próprias',
  resumo: [
    { t: '🔄 As quatro etapas', ini: 'o orçamento tem começo, meio e fim. Alguém propõe, alguém aprova, alguém gasta e alguém confere.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Etapa</th><th>Quem conduz</th></tr></thead><tbody>
      <tr><td><b>1. Elaboração</b></td><td>Executivo</td></tr>
      <tr><td><b>2. Discussão e aprovação</b></td><td>Legislativo</td></tr>
      <tr><td><b>3. Execução</b></td><td>Todos os Poderes, cada um com sua parte</td></tr>
      <tr><td><b>4. Controle e avaliação</b></td><td>Controles interno e externo</td></tr></tbody></table></div>
      <p><b>Ciclo não é exercício:</b> o exercício financeiro dura <b>1 ano</b>. O ciclo dura <b>mais</b>, pois começa antes e termina depois dele.</p>` },
    { t: '📝 Elaboração e prazos', ini: 'cada Poder diz quanto precisa. O Executivo junta tudo em um só projeto.', h: `
      <p><b>Prazos da União:</b></p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Projeto</th><th>Envio até</th><th>Devolução até</th></tr></thead><tbody>
      <tr><td><b>LDO</b></td><td>15 de abril</td><td>17 de julho</td></tr>
      <tr><td><b>LOA</b></td><td>31 de agosto</td><td>22 de dezembro</td></tr>
      <tr><td><b>PPA</b></td><td>31 de agosto do 1º ano de mandato</td><td>22 de dezembro</td></tr></tbody></table></div>
      <p><b>A lei fala em meses:</b> LDO, <b>8 meses e meio</b> antes do fim do exercício. LOA e PPA, <b>4 meses</b>.</p>
      <p><b>O Executivo não enviou a proposta?</b> O Legislativo usa como proposta a <b>lei de orçamento vigente</b>.</p>` },
    { t: '🏛️ Aprovação e emendas', ini: 'o projeto vai ao Congresso, e os parlamentares podem propor mudanças, que se chamam emendas.', h: `
      <p><b>Comissão mista:</b> deputados e senadores dão <b>parecer</b>. Depois, o <b>Plenário das duas Casas</b> vota.</p>
      <p><b>Emenda que cria despesa na LOA</b> precisa:</p>
      <ul><li>combinar com o <b>PPA</b> e a <b>LDO</b>;</li><li>indicar o dinheiro, vindo de <b>anulação de despesa</b>.</li></ul>
      <p><b>Não pode anular:</b> pessoal e encargos, serviço da dívida e transferências tributárias constitucionais.</p>
      <p><b>Emendas individuais:</b> até <b>2%</b> da receita corrente líquida; <b>metade</b> vai para a <b>saúde</b>. A execução é <b>obrigatória</b>, salvo impedimento técnico.</p>
      <p><b>Novo (EC 143/2026):</b> se a <b>dívida bruta</b> crescer em relação ao PIB, as emendas individuais e de bancada ficam limitadas a <b>90%</b> do valor. Vale a partir da LOA de <b>2027</b>.</p>
      <p><b>O Presidente quer mudar o projeto?</b> Pode, até <b>começar a votação</b> daquela parte na Comissão mista.</p>` },
    { t: '⚙️ Execução e controle', ini: 'com a lei aprovada, começa o gasto. Durante todo o caminho, há fiscalização.', h: `
      <ul><li><b>Até 30 dias</b> após a publicação: o Executivo define a <b>programação financeira</b> e o cronograma mensal.</li><li><b>A cada 2 meses:</b> se a receita não bastar para as metas fiscais, os Poderes fazem <b>limitação de empenho</b> e movimentação financeira.</li></ul>
      <p><b>Não se limitam</b> as obrigações constitucionais e legais, como o <b>serviço da dívida</b>.</p>
      <p><b>O controle da legalidade é:</b></p>
      <ul><li><b>prévio</b>: antes;</li><li><b>concomitante</b>: durante;</li><li><b>subsequente</b>: depois.</li></ul>` },
    { t: '🧰 Tipos e técnicas', ini: 'tipo é quem faz o orçamento. Técnica é o jeito de fazer.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Quem elabora</th><th>Quem aprova</th></tr></thead><tbody>
      <tr><td><b>Legislativo</b></td><td>Legislativo</td><td>Legislativo</td></tr>
      <tr><td><b>Executivo</b></td><td>Executivo</td><td>Executivo</td></tr>
      <tr><td><b>Misto</b>, o do Brasil</td><td>Executivo</td><td>Legislativo</td></tr></tbody></table></div>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Técnica</th><th>Marca</th></tr></thead><tbody>
      <tr><td><b>Tradicional</b></td><td>Lista o que se compra; repete o ano anterior</td></tr>
      <tr><td><b>Desempenho</b></td><td>Mostra o que se faz, mas sem ligação com o planejamento</td></tr>
      <tr><td><b>Base zero</b></td><td>Tudo é justificado de novo</td></tr>
      <tr><td><b>Programa</b></td><td>Liga gasto, objetivo e meta ao planejamento</td></tr></tbody></table></div>` }
  ],
  bizus: ['Elabora, aprova, executa, controla.', 'LDO em abril; LOA em agosto.', 'Pessoal, dívida e repasse: não anule.', 'Faltou receita, limite o empenho.', 'Base zero: ninguém tem gasto garantido.'],
  jogos: [
    { id: 'wc-j1', tipo: 'liga', t: 'Qual é a etapa?', op: ['Elaboração', 'Aprovação', 'Controle'], itens: [
      { q: 'O Executivo junta as propostas dos órgãos', r: 0, e: 'Ainda é a montagem do projeto.' }, { q: 'O Congresso vota as emendas', r: 1, e: 'É o papel do Legislativo.' }, { q: 'O Tribunal de Contas examina os gastos', r: 2, e: 'É a verificação do que foi feito.' }] },
    { id: 'wc-j2', tipo: 'liga', t: 'Qual é o prazo de envio, na União?', op: ['15 de abril', '31 de agosto'], itens: [
      { q: 'Projeto da LDO', r: 0, e: 'Oito meses e meio antes do fim do exercício.' }, { q: 'Projeto da LOA', r: 1, e: 'Quatro meses antes do fim do exercício.' }] },
    { id: 'wc-j3', tipo: 'liga', t: 'A emenda pode anular esta dotação?', op: ['Pode', 'Não pode'], itens: [
      { q: 'Salários de servidores', r: 1, e: 'Pessoal e encargos ficam de fora.' }, { q: 'Compra de veículos', r: 0, e: 'Não está entre as proibidas.' }] },
    { id: 'wc-j4', tipo: 'liga', t: 'Que controle é esse?', op: ['Prévio', 'Concomitante', 'Subsequente'], itens: [
      { q: 'Exame durante a obra', r: 1, e: 'Ocorre junto com a execução.' }, { q: 'Exame antes do gasto', r: 0, e: 'Vem antes.' }, { q: 'Exame das contas do ano encerrado', r: 2, e: 'Vem depois.' }] },
    { id: 'wc-j5', tipo: 'liga', t: 'Qual é a técnica?', op: ['Tradicional', 'Base zero', 'Programa'], itens: [
      { q: '“Mesmo gasto do ano passado, mais 5%”', r: 0, e: 'Repete o ano anterior.' }, { q: '“Justifique tudo de novo”', r: 1, e: 'Nenhum gasto está garantido.' }, { q: '“Meta: vacinar mil crianças”', r: 2, e: 'Liga o gasto a uma meta.' }] }
  ],
  fonte: {
    c166a: { r: 'Constituição, art. 166, §§ 1º, I, 2º, 4º, 5º e 8º', u: CF, t: 'Artigo 166 […] § 1º Caberá a uma <b>Comissão mista permanente de Senadores e Deputados</b>: I - examinar e emitir <b>parecer</b> sobre os projetos referidos neste artigo e sobre as contas apresentadas anualmente pelo Presidente da República; […]<br>§ 2º As emendas serão apresentadas na Comissão mista, que sobre elas emitirá parecer, e apreciadas, na forma regimental, pelo <b>Plenário das duas Casas</b> do Congresso Nacional.<br>§ 4º As emendas ao projeto de lei de diretrizes orçamentárias não poderão ser aprovadas quando <b>incompatíveis com o plano plurianual</b>.<br>§ 5º O Presidente da República poderá enviar mensagem ao Congresso Nacional para propor modificação nos projetos a que se refere este artigo <b>enquanto não iniciada a votação, na Comissão mista</b>, da parte cuja alteração é proposta.<br>§ 8º Os recursos que, em decorrência de veto, emenda ou rejeição do projeto de lei orçamentária anual, <b>ficarem sem despesas correspondentes</b> poderão ser utilizados, conforme o caso, mediante <b>créditos especiais ou suplementares</b>, com prévia e específica autorização legislativa.' },
    c166b: { r: 'Constituição, art. 166, §§ 3º, I e II, e 9º', u: CF, t: 'Artigo 166 […] § 3º As emendas ao projeto de lei do orçamento anual ou aos projetos que o modifiquem somente podem ser aprovadas caso: I - sejam <b>compatíveis</b> com o plano plurianual e com a lei de diretrizes orçamentárias; II - indiquem os recursos necessários, admitidos apenas os provenientes de <b>anulação de despesa, excluídas</b> as que incidam sobre: a) dotações para <b>pessoal e seus encargos</b>; b) <b>serviço da dívida</b>; c) <b>transferências tributárias constitucionais</b> para Estados, Municípios e Distrito Federal; […]<br>§ 9º As emendas individuais ao projeto de lei orçamentária serão aprovadas no limite de <b>2% (dois por cento) da receita corrente líquida</b> do exercício anterior ao do encaminhamento do projeto, observado que a <b>metade</b> desse percentual será destinada a ações e serviços públicos de <b>saúde</b>.' },
    a35: { r: 'ADCT, art. 35, § 2º, II e III', u: CF, t: 'Artigo 35 […] § 2º […] II - o projeto de lei de <b>diretrizes orçamentárias</b> será encaminhado até <b>oito meses e meio</b> antes do encerramento do exercício financeiro e devolvido para sanção até o encerramento do primeiro período da sessão legislativa; III - o projeto de lei <b>orçamentária</b> da União será encaminhado até <b>quatro meses</b> antes do encerramento do exercício financeiro e devolvido para sanção até o encerramento da sessão legislativa.' },
    l32: { r: 'Lei 4.320/1964, art. 32', u: L, t: 'Artigo 32. Se não receber a proposta orçamentária no prazo fixado nas Constituições ou nas Leis Orgânicas dos Municípios, o Poder Legislativo considerará como proposta a <b>Lei de Orçamento vigente</b>.' },
    l77: { r: 'Lei 4.320/1964, arts. 77 e 81', u: L, t: 'Artigo 77. A verificação da legalidade dos atos de execução orçamentária será <b>prévia, concomitante e subseqüente</b>.<br>Artigo 81. O contrôle da execução orçamentária, pelo <b>Poder Legislativo</b>, terá por objetivo verificar a <b>probidade</b> da administração, a guarda e legal emprêgo dos dinheiros públicos e o <b>cumprimento da Lei de Orçamento</b>.' },
    r8: { r: 'LRF, arts. 8º e 9º', u: R, t: 'Artigo 8º <b>Até trinta dias</b> após a publicação dos orçamentos, […] o Poder Executivo estabelecerá a <b>programação financeira e o cronograma de execução mensal de desembolso</b>.<br>Artigo 9º Se verificado, ao final de um <b>bimestre</b>, que a realização da receita poderá não comportar o cumprimento das metas de resultado primário ou nominal estabelecidas no Anexo de Metas Fiscais, os Poderes e o Ministério Público promoverão, por ato próprio e nos montantes necessários, nos trinta dias subseqüentes, <b>limitação de empenho e movimentação financeira</b>, segundo os critérios fixados pela lei de diretrizes orçamentárias.' }
  },
  lei: [[], ['a35', 'l32'], ['c166a', 'c166b'], ['r8', 'l77'], []],
  subs: [['eta', 'As quatro etapas'], ['ela', 'Elaboração e prazos'], ['apr', 'Aprovação e emendas'], ['exe', 'Execução e controle'], ['tec', 'Tipos e técnicas']],
  tec: [],
  cards: [
    { id: 'wc-c1', f: 'Quais são as etapas do ciclo?', v: '1. Elaboração<br>2. Aprovação<br>3. Execução<br>4. Controle' },
    { id: 'wc-c2', f: 'O ciclo dura um ano?', v: '<b>Não</b><br>Dura mais que o exercício' },
    { id: 'wc-c3', f: 'O Executivo não enviou a proposta?', v: 'Vale como proposta a <b>lei vigente</b>' },
    { id: 'wc-c4', f: 'Quando se envia a LOA, na União?', v: 'Até <b>31 de agosto</b><br>4 meses antes do fim do ano' },
    { id: 'wc-c5', f: 'Quando se envia a LDO, na União?', v: 'Até <b>15 de abril</b><br>8 meses e meio antes' },
    { id: 'wc-c6', f: 'Quem dá parecer sobre as emendas?', v: '<b>Comissão mista</b> de deputados e senadores' },
    { id: 'wc-c7', f: 'O que a emenda não pode anular?', v: '• Pessoal<br>• Serviço da dívida<br>• Transferências constitucionais' },
    { id: 'wc-c8', f: 'Limite das emendas individuais?', v: '<b>2%</b> da receita corrente líquida<br><b>Metade</b> para a saúde' },
    { id: 'wc-c9', f: 'Até quando o Presidente muda o projeto?', v: 'Até <b>começar a votação</b> da parte na Comissão mista' },
    { id: 'wc-c10', f: 'Veto deixou dinheiro sem despesa?', v: 'Crédito <b>especial ou suplementar</b>, com autorização' },
    { id: 'wc-c11', f: 'Prazo da programação financeira?', v: '<b>30 dias</b> após publicar o orçamento' },
    { id: 'wc-c12', f: 'Receita não basta para as metas?', v: '<b>Limitação de empenho</b>' },
    { id: 'wc-c13', f: 'Momentos do controle da legalidade?', v: '• Prévio<br>• Concomitante<br>• Subsequente' },
    { id: 'wc-c14', f: 'Qual é o tipo de orçamento do Brasil?', v: '<b>Misto</b>' },
    { id: 'wc-c15', f: 'Marca do orçamento tradicional?', v: 'Lista gastos e <b>repete o ano anterior</b>' },
    { id: 'wc-c16', f: 'Marca do orçamento base zero?', v: 'Tudo é <b>justificado de novo</b>' },
    { id: 'wc-c17', f: 'Marca do orçamento-programa?', v: 'Liga gasto a <b>objetivo e meta</b>' },
    { id: 'wc-c18', f: 'O que falta ao orçamento de desempenho?', v: 'Ligação com o <b>planejamento</b>' },
    { id: 'wc-c19', f: 'Emenda à LDO contra o PPA?', v: '<b>Não</b> pode ser aprovada' },
    { id: 'wc-c20', f: 'O que é orçamento do tipo executivo?', v: 'O Executivo <b>elabora e aprova</b>' }
  ],
  questoes: [
    { id: 'wc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'eta', d: 2, k: 'wc-c2', pg: 'x', q: 'O ciclo orçamentário coincide com o exercício financeiro.', gab: 'E', x: ['coincide com o', 'é mais longo que o'], com: '<b>O correto seria:</b> a elaboração começa <b>antes</b> do exercício, e o controle termina <b>depois</b>.' },
    { id: 'wc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ela', d: 2, k: 'wc-c3', l: ['l32'], q: 'Se não receber a proposta orçamentária no prazo, o Poder Legislativo considerará como proposta a lei de orçamento vigente.', gab: 'C', com: 'É o texto da <b>Lei 4.320</b>.' },
    { id: 'wc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'apr', d: 3, k: 'wc-c7', l: ['c166b'], pg: 'x', q: 'Os recursos para emenda ao projeto de lei orçamentária anual podem vir da anulação de dotação para o serviço da dívida.', gab: 'E', x: ['podem', 'não podem'], com: '<b>O correto seria:</b> ficam de fora <b>pessoal, serviço da dívida</b> e transferências tributárias constitucionais.' },
    { id: 'wc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'apr', d: 3, k: 'wc-c8', l: ['c166b'], q: 'Metade do limite das emendas parlamentares individuais ao projeto de lei orçamentária da União é destinada a ações e serviços públicos de saúde.', gab: 'C', com: 'O limite é de <b>2%</b> da receita corrente líquida; metade equivale a 1%.' },
    { id: 'wc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'exe', d: 2, k: 'wc-c11', l: ['r8'], q: 'Publicados os orçamentos, o Poder Executivo tem até trinta dias para estabelecer a programação financeira e o cronograma mensal de desembolso.', gab: 'C', com: 'É a regra da <b>LRF</b>.' },
    { id: 'wc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tec', d: 2, k: 'wc-c16', pg: 'i', q: 'No orçamento de base zero, o gasto do ano anterior garante a dotação do ano seguinte.', gab: 'E', x: ['garante', 'não garante'], com: '<b>O correto seria:</b> cada gasto precisa ser <b>justificado de novo</b>.' },
    { id: 'wc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tec', d: 2, k: 'wc-c14', pg: 't', q: 'O orçamento brasileiro é do tipo legislativo, pois é o Congresso Nacional que o aprova.', gab: 'E', x: ['legislativo, pois é o Congresso Nacional que o aprova', 'misto, pois o Executivo o elabora e o Legislativo o aprova'], com: '<b>O correto seria:</b> no tipo legislativo, o Parlamento também <b>elabora</b> o orçamento.' },
    { id: 'wc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'apr', d: 3, k: 'wc-c9', l: ['c166a'], q: 'O Presidente da República pode propor mudança no projeto de lei orçamentária enquanto não iniciada, na Comissão mista, a votação da parte a ser alterada.', gab: 'C', com: 'O limite é o <b>início da votação</b> daquela parte.' },
    { id: 'wc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'exe', d: 2, k: 'wc-c13', l: ['l77'], q: 'A verificação da legalidade dos atos de execução orçamentária é prévia, concomitante e subsequente.', gab: 'C', com: 'Ou seja, <b>antes, durante e depois</b>.' },
    { id: 'wc-fgv01', b: 'FGV', tipo: 'ME', s: 'eta', d: 2, k: 'wc-c1', pg: 'c-ccc', q: 'Deputados e senadores analisam as emendas ao projeto de lei orçamentária e se preparam para votá-lo. O ciclo orçamentário está na etapa de:',
      alt: ['elaboração da proposta;', 'discussão e aprovação;', 'controle e avaliação;', 'execução orçamentária;', 'programação financeira.'], gab: 1, com: 'Nessa etapa, atua o <b>Legislativo</b>.', ex: ['Ela termina com o envio do projeto.', '', 'Eles verificam o que foi gasto.', 'Ela depende da lei já aprovada.', 'Ela é feita após a publicação do orçamento.'] },
    { id: 'wc-fgv02', b: 'FGV', tipo: 'ME', s: 'tec', d: 3, k: 'wc-c15', pg: 'cccc-', q: 'Um órgão pediu o mesmo valor do ano passado, com mais 5%. A proposta lista apenas pessoal, material e serviços, sem falar de objetivos. Essa forma de orçar é típica do orçamento:',
      alt: ['misto;', 'de base zero;', 'de desempenho;', 'programa;', 'tradicional.'], gab: 4, com: 'Ele olha para o <b>passado</b> e para os itens de gasto.', ex: ['Esse é um tipo de orçamento, e não uma técnica.', 'Ele exigiria justificar todos os gastos.', 'Ele mostraria o que o órgão faz.', 'Ele teria objetivos e metas.', ''] },
    { id: 'wc-fgv03', b: 'FGV', tipo: 'ME', s: 'tec', d: 3, k: 'wc-c16', pg: 'cc-cc', q: 'Um governador determinou que cada área apresente seus gastos em pacotes de decisão, em ordem de importância. Nenhuma despesa será mantida só por já existir. A técnica adotada é o orçamento:',
      alt: ['tradicional;', 'legislativo;', 'de base zero;', 'de desempenho;', 'incremental.'], gab: 2, com: 'Os <b>pacotes de decisão</b> são a marca dessa técnica.', ex: ['Ele repete o gasto anterior.', 'Esse é um tipo de orçamento, e não uma técnica.', '', 'Ele mostra o que se faz, sem questionar tudo do zero.', 'Ele parte do valor do ano anterior.'] },
    { id: 'wc-fgv04', b: 'FGV', tipo: 'ME', s: 'apr', d: 3, k: 'wc-c8', l: ['c166b'], pg: 'k-kkk', q: 'No exercício anterior ao do envio do projeto de lei orçamentária da União, a receita corrente líquida foi de R$ 1 trilhão. Pelo texto constitucional, a parte do limite das emendas individuais destinada à saúde é de:',
      alt: ['R$ 5 bilhões;', 'R$ 10 bilhões;', 'R$ 12 bilhões;', 'R$ 15,5 bilhões;', 'R$ 20 bilhões.'], gab: 1, com: '2% de 1 trilhão são 20 bilhões, e a <b>metade</b> vai para a saúde.', ex: ['Aplicou a metade sobre 1%, que é o teto das emendas de bancada.', '', 'Usou 1,2%, percentual do texto antigo.', 'Usou 1,55%, a parte dos Deputados.', 'É o limite total, sem dividir.'] },
    { id: 'wc-fgv05', b: 'FGV', tipo: 'ME', s: 'exe', d: 3, k: 'wc-c12', l: ['r8'], pg: '-cccc', q: 'Ao final de um bimestre, verificou-se que a receita pode não bastar para cumprir a meta de resultado primário. Nos trinta dias seguintes, os Poderes devem promover:',
      alt: ['a limitação de empenho e movimentação financeira;', 'a suspensão do pagamento da dívida;', 'uma nova votação da lei orçamentária;', 'a anulação de todos os empenhos;', 'a abertura de crédito extraordinário.'], gab: 0, com: 'Os critérios estão na <b>LDO</b>.', ex: ['', 'O serviço da dívida não sofre limitação.', 'A lei não exige isso.', 'A limitação é só no montante necessário.', 'Ele serve para despesa urgente e imprevisível.'] },
    { id: 'wc-fgv06', b: 'FGV', tipo: 'ME', s: 'ela', d: 3, k: 'wc-c4', l: ['a35'], pg: 'ttt-t', q: 'Na União, o projeto da lei orçamentária de 2028 deve ser enviado ao Congresso Nacional até:',
      alt: ['15 de abril de 2027;', '17 de julho de 2027;', '22 de dezembro de 2027;', '31 de agosto de 2027;', '31 de dezembro de 2027.'], gab: 3, com: 'São <b>quatro meses</b> antes do fim do exercício.', ex: ['É o prazo de envio da LDO.', 'É o fim do primeiro período da sessão legislativa.', 'É o prazo de devolução para sanção.', '', 'É o fim do exercício financeiro.'] },
    { id: 'wc-fgv07', b: 'FGV', tipo: 'ME', s: 'apr', d: 3, k: 'wc-c10', l: ['c166a'], pg: 'rrr-r', q: 'Um veto à lei orçamentária deixou R$ 50 milhões sem despesa correspondente. Esses recursos:',
      alt: ['podem ser gastos por decreto, sem autorização;', 'só podem ser usados no exercício seguinte;', 'devem ser repartidos entre os Estados;', 'podem ser usados por crédito especial ou suplementar, com autorização legislativa;', 'devem pagar a dívida pública.'], gab: 3, com: 'A autorização deve ser <b>prévia e específica</b>.', ex: ['A autorização legislativa é necessária.', 'A Constituição não exige essa espera.', 'A Constituição não prevê isso.', '', 'A Constituição não impõe esse destino.'] },
    { id: 'wc-fcc01', b: 'FCC', tipo: 'ME', s: 'eta', d: 2, k: 'wc-c1', pg: 'i-iii', q: 'A ordem das etapas do ciclo orçamentário é',
      alt: ['aprovação, elaboração, execução e controle.', 'elaboração, aprovação, execução e controle.', 'elaboração, execução, aprovação e controle.', 'controle, elaboração, aprovação e execução.', 'elaboração, aprovação, controle e execução.'], gab: 1, com: 'Primeiro se <b>propõe</b>; por último, se <b>confere</b>.', ex: ['A elaboração vem antes da aprovação.', '', 'A aprovação vem antes da execução.', 'O controle fecha o ciclo.', 'A execução vem antes do controle.'] },
    { id: 'wc-fcc02', b: 'FCC', tipo: 'ME', s: 'apr', d: 2, k: 'wc-c6', l: ['c166a'], pg: 'cccc-', q: 'As emendas ao projeto de lei orçamentária da União recebem parecer',
      alt: ['do Tribunal de Contas da União.', 'do Presidente da República.', 'do Supremo Tribunal Federal.', 'do Ministério Público.', 'da Comissão mista de senadores e deputados.'], gab: 4, com: 'Depois, elas são votadas pelo <b>Plenário</b> das duas Casas.', ex: ['Ele auxilia o controle externo.', 'Ele envia o projeto e o sanciona.', 'Ele não atua nessa fase.', 'Ele não dá parecer sobre emendas.', ''] },
    { id: 'wc-fcc03', b: 'FCC', tipo: 'ME', s: 'ela', d: 2, k: 'wc-c5', l: ['a35'], pg: 'kk-kk', q: 'O projeto de lei de diretrizes orçamentárias da União deve ser enviado, antes do encerramento do exercício financeiro, até',
      alt: ['três meses.', 'quatro meses.', 'oito meses e meio.', 'seis meses.', 'dez meses.'], gab: 2, com: 'A data equivale a <b>15 de abril</b>.', ex: ['A regra não prevê esse prazo.', 'É o prazo da LOA.', '', 'A regra não prevê esse prazo.', 'A regra não prevê esse prazo.'] },
    { id: 'wc-fcc04', b: 'FCC', tipo: 'ME', s: 'tec', d: 2, k: 'wc-c17', pg: '-cccc', q: 'O orçamento-programa caracteriza-se por',
      alt: ['ligar os gastos a objetivos e metas.', 'dar atenção só aos itens comprados.', 'dispensar a definição de metas.', 'ser aprovado pelo próprio Executivo.', 'repetir os gastos do ano anterior.'], gab: 0, com: 'Ele é o orçamento ligado ao <b>planejamento</b>.', ex: ['', 'É marca do orçamento tradicional.', 'Ele depende das metas.', 'É marca do tipo executivo.', 'É marca do orçamento tradicional.'] },
    { id: 'wc-fcc05', b: 'FCC', tipo: 'ME', s: 'tec', d: 2, k: 'wc-c20', pg: 'ccc-c', q: 'O orçamento do tipo executivo é aquele em que',
      alt: ['o Judiciário aprova o orçamento.', 'o Legislativo elabora e aprova o orçamento.', 'o Executivo elabora, e o Legislativo aprova.', 'o Executivo elabora e aprova o orçamento.', 'a população aprova o orçamento em plebiscito.'], gab: 3, com: 'Ele é próprio de regimes <b>autoritários</b>.', ex: ['Nenhum dos tipos prevê isso.', 'É o tipo legislativo.', 'É o tipo misto.', '', 'Nenhum dos tipos prevê isso.'] },
    { id: 'wc-fcc06', b: 'FCC', tipo: 'ME', s: 'apr', d: 3, k: 'wc-c19', l: ['c166a'], pg: 'r-rrr', q: 'A emenda ao projeto de lei de diretrizes orçamentárias que contraria o plano plurianual',
      alt: ['pode ser aprovada por maioria simples.', 'não pode ser aprovada.', 'pode ser aprovada, se indicar recursos.', 'altera automaticamente o plano plurianual.', 'depende de autorização do Tribunal de Contas.'], gab: 1, com: 'A LDO deve <b>respeitar</b> o PPA.', ex: ['A incompatibilidade impede a aprovação.', '', 'Indicar recursos não resolve a incompatibilidade.', 'A Constituição não prevê isso.', 'A Constituição não prevê isso.'] },
    { id: 'wc-fcc07', b: 'FCC', tipo: 'ME', s: 'exe', d: 1, k: 'wc-c13', l: ['l77'], pg: 'cccc-', q: 'O controle da legalidade feito durante a execução da despesa é chamado de',
      alt: ['prévio.', 'subsequente.', 'posterior.', 'social.', 'concomitante.'], gab: 4, com: 'Ele ocorre <b>ao mesmo tempo</b> que o ato.', ex: ['Vem antes.', 'Vem depois.', 'Vem depois.', 'É o feito pela população.', ''] },
    { id: 'wc-fcc08', b: 'FCC', tipo: 'ME', s: 'tec', d: 3, k: 'wc-c18', pg: 'cc-cc', q: 'O orçamento de desempenho difere do orçamento-programa porque, no de desempenho,',
      alt: ['só importa a lista de itens comprados.', 'todo gasto é justificado de novo.', 'falta a ligação com o planejamento central.', 'o Legislativo elabora a proposta.', 'não se mostra o que o governo faz.'], gab: 2, com: 'Ele foi um <b>passo intermediário</b> entre o tradicional e o programa.', ex: ['É marca do orçamento tradicional.', 'É marca do orçamento de base zero.', '', 'É marca do tipo legislativo.', 'Ele mostra justamente isso.'] }
  ]
});
})();

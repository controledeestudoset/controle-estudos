/* Central de Estudos — Direito Tributário › Garantias e privilégios. Conteúdo autoral; ids FIXOS. */
(() => {
const C = 'https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm';
const L = 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11101.htm';
const V = 'https://portal.stf.jus.br/jurisprudencia/sumariosumulas.asp?base=30&sumula=2403';
centralAdd({
  id: 'trib-garantias', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'CTN, arts. 183 a 193, e Lei 11.101/2005, art. 83, conferidos no Planalto; ADPF 357 do STF, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '🏦 Que bens respondem', ini: 'em regra, tudo o que o devedor tem pode pagar o tributo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Bem</th><th>Responde?</th></tr></thead><tbody>
      <tr><td>Imóvel com <b>hipoteca</b></td><td><b>Sim</b></td></tr>
      <tr><td>Bem que o dono declarou <b>impenho&shy;rável</b></td><td><b>Sim</b></td></tr>
      <tr><td>Bem que a <b>lei</b> declara absoluta&shy;mente impenho&shy;rável</td><td><b>Não</b></td></tr></tbody></table></div>
      <p><b>A data não importa:</b> a hipoteca feita antes do tributo também não protege o bem.</p>
      <p><b>A lista do CTN não é fechada.</b> Outra lei pode criar mais garantias.</p>` },
    { t: '🕵️ Fraude e bloqueio', ini: 'o devedor não pode esvaziar o patrimônio para não pagar.', h: `
      <p><b>Presume-se fraude</b> quando ele vende ou dá bens em garantia depois de o crédito ser <b>inscrito em dívida ativa</b>.</p>
      <p><b>Não há presunção</b> se ele <b>reservou</b> bens ou rendas suficientes para pagar toda a dívida inscrita.</p>
      <p><b>Bloqueio de bens pelo juiz.</b> Precisa de tudo isto:</p>
      <ul><li>o devedor foi <b>citado</b>;</li><li>não pagou <b>nem</b> apresentou bens;</li><li>não foram <b>encontrados</b> bens penhoráveis.</li></ul>
      <p><b>Limite:</b> o <b>valor da dívida</b>. O que passar é liberado na hora.</p>` },
    { t: '🥇 Quem recebe antes', ini: 'fora da falência, o tributo só perde para dois créditos.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ordem</th><th>Crédito</th></tr></thead><tbody>
      <tr><td><b>1º</b></td><td><b>Trabalho</b> e acidente de trabalho</td></tr>
      <tr><td><b>2º</b></td><td><b>Tributo</b></td></tr>
      <tr><td><b>3º</b></td><td>Os demais</td></tr></tbody></table></div>
      <p><b>Sem fila de credores:</b> a cobrança judicial não depende de habilitação em falência, recuperação judicial ou inventário.</p>
      <p><b>União antes dos Estados?</b> <b>Não.</b> O CTN ainda traz essa ordem, mas o STF decidiu, na ADPF 357, que ela não vale diante da Constituição. Os entes estão em pé de <b>igualdade</b>.</p>
      <p><b>Na prova:</b> veja se a questão pede a letra do CTN ou a posição do STF.</p>` },
    { t: '📉 Na falência', ini: 'a fila muda, e o tributo desce.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ordem</th><th>Crédito</th></tr></thead><tbody>
      <tr><td><b>Antes</b></td><td><b>Extracon&shy;cursais</b></td></tr>
      <tr><td><b>1º</b></td><td>Trabalho, até <b>150 salários</b> mínimos por pessoa, e acidente</td></tr>
      <tr><td><b>2º</b></td><td><b>Garantia real</b>, até o valor do bem</td></tr>
      <tr><td><b>3º</b></td><td><b>Tributo</b>, sem a multa</td></tr>
      <tr><td><b>Depois</b></td><td>Comuns, <b>multas</b> e subor&shy;dinados</td></tr></tbody></table></div>
      <p><b>A multa tributária</b> só passa à frente dos <b>subordinados</b>.</p>
      <p><b>Fato gerador durante a falência?</b> O tributo é <b>extraconcursal</b> e fica fora dessa fila.</p>` },
    { t: '🧾 Prova de quitação', ini: 'em alguns atos, é preciso mostrar que os tributos estão em dia.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ato</th><th>Quais tributos</th></tr></thead><tbody>
      <tr><td>Obter <b>recupe&shy;ração judicial</b></td><td>Todos</td></tr>
      <tr><td><b>Extinguir</b> as obrigações do falido</td><td>Todos</td></tr>
      <tr><td>Sentença de <b>partilha</b></td><td>Dos bens e rendas do <b>espólio</b></td></tr>
      <tr><td><b>Contratar</b> com o governo</td><td>Da Fazenda <b>interes&shy;sada</b>, sobre a atividade</td></tr></tbody></table></div>
      <p><b>Dívida parcelada ou suspensa</b> não impede a recuperação judicial: serve a certidão <b>positiva com efeitos de negativa</b>.</p>
      <p><b>No contrato com o governo</b>, uma lei pode dispensar a prova.</p>` }
  ],
  bizus: ['Só a lei salva o bem; hipoteca, não.', 'Inscreveu e vendeu tudo? Presume-se fraude.', 'Trabalhador na frente; tributo logo atrás.', 'Na falência, garantia real passa; multa vai para o fim.', 'Recuperação, partilha e contrato pedem certidão.'],
  jogos: [
    { id: 'jz-j1', tipo: 'liga', t: 'O bem responde pelo tributo?', op: ['Responde', 'Não responde'], itens: [
      { q: 'Imóvel hipotecado a um banco', r: 0, e: 'O ônus real não protege.' }, { q: 'Bem absolutamente impenhorável por lei', r: 1, e: 'É a única exceção.' }] },
    { id: 'jz-j2', tipo: 'liga', t: 'Presume-se fraude?', op: ['Sim', 'Não'], itens: [
      { q: 'Vendeu o único bem depois da inscrição', r: 0, e: 'Nada sobrou para pagar.' }, { q: 'Vendeu um bem, mas guardou outros suficientes', r: 1, e: 'Há reserva para a dívida.' }] },
    { id: 'jz-j3', tipo: 'liga', t: 'Fora da falência, vem antes ou depois do tributo?', op: ['Antes', 'Depois'], itens: [
      { q: 'Salários', r: 0, e: 'É crédito trabalhista.' }, { q: 'Dívida com fornecedor', r: 1, e: 'O tributo prefere.' }] },
    { id: 'jz-j4', tipo: 'liga', t: 'Na falência, onde fica?', op: ['Antes do tributo', 'Depois do tributo'], itens: [
      { q: 'Garantia real, até o valor do bem', r: 0, e: 'Está em segundo na ordem.' }, { q: 'Multa tributária', r: 1, e: 'Só passa dos subordinados.' }] },
    { id: 'jz-j5', tipo: 'liga', t: 'Exige prova de quitação?', op: ['Exige', 'Não exige'], itens: [
      { q: 'Sentença de partilha', r: 0, e: 'É o artigo 192.' }, { q: 'Compra de roupas em uma loja', r: 1, e: 'Não está nos casos do CTN.' }] }
  ],
  fonte: {
    g184: { r: 'CTN, arts. 183 e 184', u: C, t: 'Artigo 183. A enumeração das garantias atribuídas neste Capítulo ao crédito tributário <b>não exclui outras</b> que sejam expressamente previstas em <b>lei</b> […]. Artigo 184. […] responde pelo pagamento do crédito tributário a <b>totalidade dos bens e das rendas</b>, de qualquer origem ou natureza, do sujeito passivo, seu espólio ou sua massa falida, <b>inclusive os gravados por ônus real</b> ou cláusula de inalienabilidade ou impenhorabilidade, <b>seja qual for a data</b> da constituição do ônus ou da cláusula, excetuados unicamente os bens e rendas que a <b>lei declare absolutamente impenhoráveis</b>.' },
    g185: { r: 'CTN, art. 185', u: C, t: '<b>Presume-se fraudulenta</b> a alienação ou oneração de bens ou rendas, ou seu comêço, por sujeito passivo em débito para com a Fazenda Pública, por crédito tributário regularmente <b>inscrito como dívida ativa</b>. Parágrafo único. O disposto neste artigo não se aplica na hipótese de terem sido <b>reservados</b>, pelo devedor, bens ou rendas <b>suficientes ao total pagamento</b> da dívida inscrita.' },
    g185a: { r: 'CTN, art. 185-A', u: C, t: 'Na hipótese de o devedor tributário, devidamente <b>citado</b>, não pagar nem apresentar bens à penhora no prazo legal e <b>não forem encontrados</b> bens penhoráveis, o <b>juiz</b> determinará a <b>indisponibilidade</b> de seus bens e direitos […]. § 1º A indisponibilidade […] limitar-se-á ao <b>valor total exigível</b>, devendo o juiz determinar o imediato levantamento […] dos bens ou valores que excederem esse limite.' },
    g186: { r: 'CTN, art. 186', u: C, t: 'O crédito tributário <b>prefere a qualquer outro</b>, seja qual for sua natureza ou o tempo de sua constituição, <b>ressalvados</b> os créditos decorrentes da legislação do <b>trabalho</b> ou do <b>acidente de trabalho</b>. Parágrafo único. Na <b>falência</b>: I – o crédito tributário não prefere aos créditos <b>extraconcursais</b> ou às importâncias passíveis de restituição, nos termos da lei falimentar, nem aos créditos com <b>garantia real</b>, no limite do valor do bem gravado; […] III – a <b>multa tributária</b> prefere apenas aos créditos <b>subordinados</b>.' },
    g187: { r: 'CTN, art. 187, caput', u: C, t: 'A cobrança judicial do crédito tributário <b>não é sujeita a concurso de credores</b> ou habilitação em falência, recuperação judicial, concordata, inventário ou arrolamento.' },
    g357: { r: 'STF, ADPF 357 e Súmula 563 (cancelada)', u: V, t: 'Em resumo nosso: em 2021, o STF decidiu que <b>não foi recebida</b> pela Constituição de 1988 a ordem que põe a <b>União</b> antes dos Estados e dos Municípios na cobrança judicial (CTN, artigo 187, parágrafo único). A Súmula 563, que aceitava essa ordem, foi <b>cancelada</b>.' },
    g188: { r: 'CTN, art. 188, caput', u: C, t: 'São <b>extraconcursais</b> os créditos tributários decorrentes de <b>fatos geradores ocorridos no curso</b> do processo de falência.' },
    g83: { r: 'Lei 11.101/2005, art. 83, I a III', u: L, t: 'I - os créditos derivados da legislação <b>trabalhista</b>, limitados a <b>150 (cento e cinquenta) salários-mínimos</b> por credor, e aqueles decorrentes de acidentes de trabalho; II - os créditos gravados com direito real de <b>garantia</b> até o limite do valor do bem gravado; III - os créditos <b>tributários</b>, independentemente da sua natureza e do tempo de constituição, <b>exceto</b> os créditos extraconcursais e as <b>multas tributárias</b>;' },
    g191: { r: 'CTN, arts. 191 a 193', u: C, t: 'Artigo 191. A <b>extinção das obrigações do falido</b> requer prova de quitação de todos os tributos. Artigo 191-A. A concessão de <b>recuperação judicial</b> depende da apresentação da prova de quitação de todos os tributos, observado o disposto nos artigos 151, 205 e 206 desta Lei. Artigo 192. Nenhuma sentença de julgamento de <b>partilha</b> ou adjudicação será proferida sem prova da quitação de todos os tributos relativos aos bens do espólio, ou às suas rendas. Artigo 193. <b>Salvo</b> quando expressamente autorizado por lei, nenhum departamento da administração pública […] celebrará <b>contrato</b> ou aceitará proposta em concorrência pública sem que o contratante ou proponente faça prova da quitação de todos os tributos devidos à <b>Fazenda Pública interessada</b>, relativos à <b>atividade</b> em cujo exercício contrata ou concorre.' }
  },
  lei: [['g184'], ['g185', 'g185a'], ['g186', 'g187', 'g357'], ['g83', 'g188'], ['g191']],
  subs: [['ben', 'Bens que respondem'], ['fra', 'Fraude e indisponibilidade'], ['pre', 'Preferência'], ['fal', 'Falência'], ['qui', 'Prova de quitação']],
  tec: [],
  cards: [
    { id: 'jz-c1', f: 'Que bens não respondem pelo tributo?', v: 'Só os que a <b>lei</b> declara <b>absolutamente impenhoráveis</b>' },
    { id: 'jz-c2', f: 'A hipoteca protege o bem?', v: '<b>Não</b>, nem se for mais antiga' },
    { id: 'jz-c3', f: 'Desde quando a venda se presume fraude?', v: 'Desde a <b>inscrição</b> em dívida ativa' },
    { id: 'jz-c4', f: 'Quando a venda não se presume fraude?', v: 'Se <b>reservou</b> bens suficientes para pagar' },
    { id: 'jz-c5', f: 'Quando o juiz bloqueia os bens?', v: 'Devedor <b>citado</b>, sem pagar, sem indicar e sem bens <b>encontrados</b>' },
    { id: 'jz-c6', f: 'Limite do bloqueio de bens?', v: 'O <b>valor da dívida</b>' },
    { id: 'jz-c7', f: 'Fora da falência, quem vem antes do tributo?', v: '<b>Trabalho</b> e acidente de trabalho' },
    { id: 'jz-c8', f: 'Na falência, garantia real × tributo?', v: 'A garantia vem antes, <b>até o valor do bem</b>' },
    { id: 'jz-c9', f: 'Na falência, a multa tributária passa quem?', v: 'Só os <b>subordinados</b>' },
    { id: 'jz-c10', f: 'Fato gerador durante a falência?', v: 'Tributo <b>extraconcursal</b>' },
    { id: 'jz-c11', f: 'O Fisco precisa se habilitar na falência?', v: '<b>Não</b>' },
    { id: 'jz-c12', f: 'A União recebe antes dos Estados?', v: 'Para o STF, <b>não</b><br>(ADPF 357)' },
    { id: 'jz-c13', f: 'Recuperação judicial e tributos?', v: 'Exige <b>prova de quitação</b><br>Vale a positiva com efeitos de negativa' },
    { id: 'jz-c14', f: 'Partilha sem prova de quitação?', v: 'O juiz <b>não</b> dá a sentença' },
    { id: 'jz-c15', f: 'Contratar com o governo exige o quê?', v: 'Quitação com a <b>Fazenda interessada</b>, sobre a atividade' },
    { id: 'jz-c16', f: 'A lista de garantias do CTN é fechada?', v: '<b>Não</b>: a lei pode criar outras' }
  ],
  questoes: [
    { id: 'jz-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ben', d: 3, k: 'jz-c2', l: ['g184'], q: 'O imóvel hipotecado antes do surgimento do tributo também responde pelo pagamento do crédito tributário.', gab: 'C', com: 'A <b>data</b> da hipoteca não importa.' },
    { id: 'jz-ce02', b: 'Cebraspe', tipo: 'CE', s: 'ben', d: 2, k: 'jz-c16', l: ['g184'], pg: 'x', q: 'A lista de garantias do CTN impede que outra lei preveja novas garantias para o crédito tributário.', gab: 'E', x: ['impede', 'não impede'], com: '<b>O correto seria:</b> ela é só um <b>começo</b>, segundo o artigo 183.' },
    { id: 'jz-ce03', b: 'Cebraspe', tipo: 'CE', s: 'fra', d: 3, k: 'jz-c3', l: ['g185'], pg: 'c', q: 'A presunção de fraude na venda de bens do devedor começa com o fato gerador do tributo.', gab: 'E', x: ['o fato gerador do tributo', 'a inscrição do crédito em dívida ativa'], com: '<b>O correto seria:</b> antes disso, o CTN <b>não</b> presume a fraude.' },
    { id: 'jz-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'jz-c11', l: ['g187'], q: 'A cobrança judicial do crédito tributário não depende de habilitação no processo de falência.', gab: 'C', com: 'O mesmo vale para o <b>inventário</b> e a recuperação judicial.' },
    { id: 'jz-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pre', d: 3, k: 'jz-c12', l: ['g357'], pg: 'x', q: 'Segundo o STF, a União tem preferência sobre os Estados na cobrança judicial dos créditos tributários.', gab: 'E', x: ['tem', 'não tem'], com: '<b>O correto seria:</b> a ordem escrita no CTN <b>não foi recebida</b> pela Constituição.' },
    { id: 'jz-ce06', b: 'Cebraspe', tipo: 'CE', s: 'fal', d: 3, k: 'jz-c9', l: ['g186'], pg: 'i', q: 'Na falência, a multa tributária é paga antes do próprio tributo.', gab: 'E', x: ['antes', 'depois'], com: '<b>O correto seria:</b> ela só passa à frente dos créditos <b>subordinados</b>.' },
    { id: 'jz-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fal', d: 3, k: 'jz-c10', l: ['g188'], q: 'O tributo cujo fato gerador ocorre durante o processo de falência é crédito extraconcursal.', gab: 'C', com: 'Ele fica <b>fora</b> da fila comum.' },
    { id: 'jz-ce08', b: 'Cebraspe', tipo: 'CE', s: 'qui', d: 3, k: 'jz-c13', l: ['g191'], q: 'Para obter a recuperação judicial, a empresa com dívida tributária parcelada pode apresentar certidão positiva com efeitos de negativa.', gab: 'C', com: 'O artigo 191-A <b>manda observar</b> essa certidão.' },
    { id: 'jz-ce09', b: 'Cebraspe', tipo: 'CE', s: 'fra', d: 3, k: 'jz-c6', l: ['g185a'], pg: 't', q: 'A indisponibilidade decretada pelo juiz atinge todos os bens do devedor.', gab: 'E', x: ['todos os bens do devedor', 'bens até o valor da dívida'], com: '<b>O correto seria:</b> o que <b>passar</b> desse valor deve ser liberado de imediato.' },
    { id: 'jz-fgv01', b: 'FGV', tipo: 'ME', s: 'fra', d: 3, k: 'jz-c4', l: ['g185'], pg: 'c-ccc', q: 'Lia tem um crédito tributário de R$ 80.000 inscrito em dívida ativa. Ela vendeu um carro, mas manteve um terreno livre de R$ 500.000. Pelo CTN, a venda do carro:',
      alt: ['é presumida fraude, pois já havia inscrição;', 'não é presumida fraude, pois ela reservou bens suficientes;', 'é nula, pois devedor não pode vender nada;', 'depende de autorização do Fisco;', 'é presumida fraude só quanto à metade.'], gab: 1, com: 'Sobrou bem <b>suficiente</b>.', ex: ['A reserva de bens afasta a presunção.', '', 'A venda é possível.', 'O CTN não exige isso.', 'Não existe essa divisão.'] },
    { id: 'jz-fgv02', b: 'FGV', tipo: 'ME', s: 'fra', d: 3, k: 'jz-c3', l: ['g185'], pg: 'cccc-', q: 'Depois de seu crédito tributário ser inscrito em dívida ativa, Téo doou o único bem que tinha. Nada sobrou para pagar a dívida. Pelo CTN, a doação:',
      alt: ['extingue a dívida tributária;', 'é válida, pois a lei só fala em venda;', 'só é fraude se já houver penhora;', 'só é fraude se houver condenação criminal;', 'é presumida fraudulenta.'], gab: 4, com: 'Doar também é <b>alienar</b>.', ex: ['A dívida continua.', 'A palavra da lei é alienação, que inclui a doação.', 'Basta a inscrição.', 'Isso não é exigido.', ''] },
    { id: 'jz-fgv03', b: 'FGV', tipo: 'ME', s: 'fal', d: 3, k: 'jz-c8', l: ['g186'], pg: 'cc-cc', q: 'Em uma falência, um banco tem crédito de R$ 300.000, garantido por um imóvel de R$ 200.000. O valor que o banco recebe antes do tributo, por causa da garantia, é de até:',
      alt: ['R$ 0;', 'R$ 100.000;', 'R$ 200.000;', 'R$ 300.000;', 'R$ 500.000.'], gab: 2, com: 'O limite é o <b>valor do bem</b>.', ex: ['A garantia real vem antes do tributo.', 'É a parte sem garantia.', '', 'O que passa do bem perde essa posição.', 'É a soma dos dois valores.'] },
    { id: 'jz-fgv04', b: 'FGV', tipo: 'ME', s: 'pre', d: 3, k: 'jz-c7', l: ['g186'], pg: 'cc-cc', q: 'Fora da falência, um devedor deve salários, tributos e uma compra a um fornecedor comum. Pela preferência do CTN, a ordem de pagamento é:',
      alt: ['tributos, salários e fornecedor;', 'fornecedor, salários e tributos;', 'salários, tributos e fornecedor;', 'salários, fornecedor e tributos;', 'tributos, fornecedor e salários.'], gab: 2, com: 'O tributo só perde para o <b>trabalho</b> e o acidente de trabalho.', ex: ['Os salários vêm antes.', 'O fornecedor é o último.', '', 'O tributo passa o fornecedor.', 'Os salários vêm antes de todos.'] },
    { id: 'jz-fgv05', b: 'FGV', tipo: 'ME', s: 'fal', d: 3, k: 'jz-c10', l: ['g188'], pg: '-cccc', q: 'A falência de uma empresa foi decretada em 2024. Em 2025, com o processo em curso, nasceu novo IPTU sobre um imóvel da massa. Esse IPTU é crédito:',
      alt: ['extraconcursal;', 'trabalhista;', 'com garantia real;', 'extinto, pois empresa falida não deve tributo;', 'subordinado.'], gab: 0, com: 'O <b>fato gerador</b> veio depois da falência.', ex: ['', 'O IPTU é tributo.', 'Não há bem dado em garantia por contrato.', 'A massa continua a dever.', 'Esse é o último da fila.'] },
    { id: 'jz-fgv06', b: 'FGV', tipo: 'ME', s: 'qui', d: 3, k: 'jz-c14', l: ['g191'], pg: 'ccc-c', q: 'Em um inventário, os herdeiros já combinaram a divisão dos bens, mas não provaram que os tributos do espólio estão pagos. Pelo CTN, a sentença de partilha:',
      alt: ['deve ser dada, pois há acordo;', 'deve ser dada, com multa;', 'não pode ser dada nem com a prova;', 'não pode ser dada sem essa prova;', 'só depende da concordância do cônjuge.'], gab: 3, com: 'A regra protege a <b>Fazenda</b>.', ex: ['O acordo não substitui a prova.', 'O CTN não prevê isso.', 'Provada a quitação, ela é possível.', '', 'A prova continua exigida.'] },
    { id: 'jz-fgv07', b: 'FGV', tipo: 'ME', s: 'pre', d: 3, k: 'jz-c12', l: ['g357'], pg: 'c-ccc', q: 'A União e um Estado cobram, na Justiça, tributos do mesmo devedor. A União afirma que deve receber primeiro, porque o CTN diz isso. De acordo com o STF, a União:',
      alt: ['tem razão, pois o CTN está em vigor;', 'não tem razão, pois não há preferência entre os entes;', 'não tem razão, pois os Estados vêm antes;', 'tem razão, mas só na falência;', 'tem razão, se o seu crédito for maior.'], gab: 1, com: 'A Constituição proíbe <b>preferências</b> entre os entes.', ex: ['Esse trecho não foi recebido.', '', 'Nenhum deles vem antes.', 'O STF não fez essa ressalva.', 'O valor não cria preferência.'] },
    { id: 'jz-fcc01', b: 'FCC', tipo: 'ME', s: 'ben', d: 2, k: 'jz-c1', l: ['g184'], pg: 'cccc-', q: 'Não respondem pelo pagamento do crédito tributário os bens',
      alt: ['que o dono declare impenhoráveis.', 'dados em hipoteca.', 'recebidos por herança.', 'situados em outro Estado.', 'que a lei declare absolutamente impenhoráveis.'], gab: 4, com: 'É a <b>única</b> exceção do artigo 184.', ex: ['A vontade do dono não basta.', 'O ônus real não os protege.', 'A origem não importa.', 'O lugar não importa.', ''] },
    { id: 'jz-fcc02', b: 'FCC', tipo: 'ME', s: 'pre', d: 2, k: 'jz-c7', l: ['g186'], pg: 'cc-cc', q: 'O crédito tributário prefere a qualquer outro, ressalvados os créditos decorrentes',
      alt: ['de contratos de aluguel.', 'de empréstimos bancários comuns.', 'da legislação do trabalho ou do acidente de trabalho.', 'de compras a prazo.', 'de cheques sem fundos.'], gab: 2, com: 'Essa é a regra <b>fora</b> da falência.', ex: ['O tributo prefere a eles.', 'O tributo prefere a eles.', '', 'O tributo prefere a eles.', 'O tributo prefere a eles.'] },
    { id: 'jz-fcc03', b: 'FCC', tipo: 'ME', s: 'fra', d: 2, k: 'jz-c5', l: ['g185a'], pg: '-cccc', q: 'O juiz determina a indisponibilidade dos bens quando o devedor, citado, não paga nem apresenta bens e',
      alt: ['não são encontrados bens penhoráveis.', 'já vendeu a empresa.', 'mora em outro Município.', 'tem mais de um credor.', 'o Fisco faz um pedido verbal.'], gab: 0, com: 'As exigências valem <b>juntas</b>.', ex: ['', 'O CTN não prevê isso.', 'O endereço não importa.', 'O número de credores não importa.', 'O CTN não prevê isso.'] },
    { id: 'jz-fcc04', b: 'FCC', tipo: 'ME', s: 'fal', d: 2, k: 'jz-c9', l: ['g186'], pg: 'ccc-c', q: 'Na falência, a multa tributária prefere apenas aos créditos',
      alt: ['trabalhistas.', 'extraconcursais.', 'com garantia real.', 'subordinados.', 'decorrentes de acidente de trabalho.'], gab: 3, com: 'Ela fica bem <b>atrás</b> do tributo.', ex: ['Eles vêm antes.', 'Eles vêm antes.', 'Eles vêm antes.', '', 'Eles vêm antes.'] },
    { id: 'jz-fcc05', b: 'FCC', tipo: 'ME', s: 'pre', d: 2, k: 'jz-c11', l: ['g187'], pg: 'c-ccc', q: 'A cobrança judicial do crédito tributário não é sujeita a',
      alt: ['prazo de prescrição.', 'concurso de credores.', 'decisão do juiz.', 'defesa do devedor.', 'limite algum.'], gab: 1, com: 'O Fisco cobra por processo <b>próprio</b>.', ex: ['O prazo é de cinco anos.', '', 'O processo é judicial.', 'A defesa é garantida.', 'Há limites na lei.'] },
    { id: 'jz-fcc06', b: 'FCC', tipo: 'ME', s: 'qui', d: 2, k: 'jz-c15', l: ['g191'], pg: 'cccc-', q: 'Salvo autorização expressa em lei, quem contrata com a administração pública deve provar a quitação dos tributos devidos',
      alt: ['a Estados estrangeiros.', 'a todos os Municípios do país.', 'por seus empregados.', 'por seus concorrentes.', 'à Fazenda Pública interessada, relativos à atividade contratada.'], gab: 4, com: 'Só conta o que se liga à <b>atividade</b> contratada.', ex: ['O CTN não exige isso.', 'A prova é para a Fazenda interessada.', 'A prova é do contratante.', 'A prova é do contratante.', ''] },
    { id: 'jz-fcc07', b: 'FCC', tipo: 'ME', s: 'qui', d: 2, k: 'jz-c13', l: ['g191'], pg: 'cc-cc', q: 'A concessão da recuperação judicial depende da apresentação de prova',
      alt: ['de aumento do lucro.', 'de venda de todos os bens.', 'de quitação de todos os tributos.', 'de demissão dos empregados.', 'de filiação a sindicato.'], gab: 2, com: 'A dívida <b>suspensa</b> não impede a concessão.', ex: ['O CTN não exige isso.', 'O CTN não exige isso.', '', 'O CTN não exige isso.', 'O CTN não exige isso.'] },
    { id: 'jz-fcc08', b: 'FCC', tipo: 'ME', s: 'ben', d: 1, k: 'jz-c2', l: ['g184'], pg: '-cccc', q: 'Respondem pelo crédito tributário, inclusive, os bens do devedor',
      alt: ['gravados por ônus real.', 'que pertencem ao vizinho.', 'vendidos antes de qualquer dívida.', 'que a lei torna absolutamente impenhoráveis.', 'alugados de terceiros.'], gab: 0, com: 'O credor da <b>hipoteca</b> não afasta o Fisco.', ex: ['', 'Só respondem os bens do devedor.', 'Eles já não são do devedor.', 'Eles são a exceção.', 'Eles não são do devedor.'] }
  ]
});
})();

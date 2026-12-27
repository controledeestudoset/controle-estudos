/* Central de Estudos — Contabilidade Geral › Balanço Patrimonial. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-bp', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, arts. 178 a 184, conferidos no Planalto; NBC TG 51 (CPC 51), que vale para exercícios iniciados a partir de 1º de janeiro de 2027, em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '📸 A foto do patrimônio', ini: 'o balanço mostra o que a empresa tem e deve em uma data.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ativo</th><th>Passivo e PL</th></tr></thead><tbody>
      <tr><td><b>Circulante</b></td><td><b>Circulante</b></td></tr>
      <tr><td><b>Não circulante:</b> realizável a longo prazo, inves&shy;timentos, imobi&shy;lizado, intangível</td><td><b>Não circulante</b></td></tr>
      <tr><td></td><td><b>Patrimônio líquido</b></td></tr></tbody></table></div>
      <p><b>Ordem do ativo:</b> do que vira dinheiro <b>mais rápido</b> para o mais lento. É a <b>liquidez</b> decrescente.</p>
      <p><b>Total do ativo</b> = total do passivo + patrimônio líquido.</p>
      <p><b>Não existe mais:</b> ativo <b>diferido</b>, ativo permanente e resultado de exercícios futuros.</p>
      <p><b>Não se juntam contas opostas:</b> cliente que deve e fornecedor que cobra ficam <b>separados</b>, salvo direito de compensar.</p>` },
    { t: '📅 Circulante ou não?', ini: 'a data que importa é o fim do exercício seguinte.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Vence ou se realiza</th><th>Grupo</th></tr></thead><tbody>
      <tr><td>Até o fim do <b>exercício seguinte</b></td><td><b>Circulante</b></td></tr>
      <tr><td><b>Depois</b> disso</td><td><b>Não circulante</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> no balanço de 31/12/2026, um empréstimo que vence em outubro de 2027 é <b>circulante</b>. Se vencer em março de 2028, é <b>não circulante</b>.</p>
      <p><b>Exceção do ciclo:</b> se a produção demora <b>mais de um exercício</b>, como em um estaleiro, vale o prazo do <b>ciclo operacional</b>.</p>
      <p><b>Dívida em parcelas</b> se divide: uma parte em cada grupo.</p>
      <p><b>O tempo muda o grupo:</b> a dívida longa vira circulante quando o prazo <b>se aproxima</b>.</p>` },
    { t: '🏦 O ativo não circulante', ini: 'são quatro subgrupos. A pergunta é: para que serve?', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Subgrupo</th><th>O que entra</th></tr></thead><tbody>
      <tr><td><b>Realizável a longo prazo</b></td><td>Direitos <b>depois</b> do exercício seguinte</td></tr>
      <tr><td><b>Investi&shy;mentos</b></td><td>Ações para <b>ficar</b>; bens que <b>não</b> servem à atividade</td></tr>
      <tr><td><b>Imobi&shy;lizado</b></td><td>Bens que se <b>tocam</b>, usados na atividade</td></tr>
      <tr><td><b>Intan&shy;gível</b></td><td>Bens que <b>não se tocam</b>: marca, software</td></tr></tbody></table></div>
      <p><b>Pegadinha:</b> empréstimo a <b>sócio, diretor, coligada ou controlada</b>, fora dos negócios normais, vai para o <b>longo prazo</b>, mesmo que vença logo.</p>
      <p><b>O mesmo bem, três lugares.</b> Um imóvel pode ser:</p>
      <ul><li><b>estoque</b>, se a empresa vende imóveis;</li><li><b>imobilizado</b>, se é a sede;</li><li><b>investimento</b>, se é para aluguel.</li></ul>` },
    { t: '💼 Passivo e patrimônio líquido', ini: 'o passivo é a parte dos outros. O patrimônio líquido é a parte dos sócios.', h: `
      <p><b>No passivo,</b> o que manda é o <b>prazo</b>.</p>
      <p><b>No patrimônio líquido,</b> a Lei das S.A. lista:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Conta</th><th>Sinal</th></tr></thead><tbody>
      <tr><td><b>Capital social</b></td><td>+</td></tr>
      <tr><td>Capital <b>ainda não pago</b></td><td><b>−</b></td></tr>
      <tr><td><b>Reservas</b> de capital e de lucros</td><td>+</td></tr>
      <tr><td><b>Ajustes</b> de avaliação patri&shy;monial</td><td>+ ou −</td></tr>
      <tr><td><b>Ações em tesouraria</b></td><td><b>−</b></td></tr>
      <tr><td><b>Prejuízos</b> acumulados</td><td><b>−</b></td></tr></tbody></table></div>
      <p><b>Cuidado:</b> a lei <b>não</b> traz lucros acumulados nesta lista. Na S.A., o lucro que sobra precisa de <b>destino</b>.</p>
      <p><b>Adiantamento de cliente</b> é <b>passivo</b>, e não receita.</p>` },
    { t: '⚖️ Por quanto cada item entra', ini: 'cada grupo tem um critério de avaliação na lei.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Item</th><th>Critério</th></tr></thead><tbody>
      <tr><td>Aplicações para <b>negociar</b></td><td><b>Valor justo</b></td></tr>
      <tr><td><b>Estoques</b></td><td><b>Custo</b> ou mercado, o que for <b>menor</b></td></tr>
      <tr><td><b>Imobi&shy;lizado</b> e intangível</td><td>Custo <b>menos</b> depre&shy;ciação ou amor&shy;tização</td></tr>
      <tr><td>Dívida em <b>moeda estrangeira</b></td><td>Câmbio da <b>data do balanço</b></td></tr></tbody></table></div>
      <p><b>Valor presente:</b> itens de <b>longo prazo</b> sempre se ajustam. Os de curto, só se o efeito for <b>relevante</b>.</p>
      <p><b>Novo:</b> para exercícios iniciados a partir de <b>1º de janeiro de 2027</b>, a apresentação segue o <b>CPC 51</b>, que substituiu o CPC 26. No balanço, a divisão em circulante e não circulante <b>continua</b>, e o <b>ágio</b> (<i>goodwill</i>) aparece em linha própria.</p>
      <p><b>Tributo diferido</b> é sempre <b>não circulante</b>.</p>` }
  ],
  bizus: ['Ativo em ordem de quem vira dinheiro antes.', 'A linha de corte é o fim do exercício seguinte.', 'Emprestou ao sócio? Longo prazo.', 'Tesouraria e prejuízo entram com sinal de menos.', 'Longo prazo sempre a valor presente.'],
  jogos: [
    { id: 'jf-j1', tipo: 'liga', t: 'Existe hoje no balanço?', op: ['Existe', 'Não existe'], itens: [
      { q: 'Ativo diferido', r: 1, e: 'Foi retirado da lei.' }, { q: 'Intangível', r: 0, e: 'É subgrupo do não circulante.' }] },
    { id: 'jf-j2', tipo: 'liga', t: 'Balanço de 31/12/2026: qual grupo?', op: ['Circulante', 'Não circulante'], itens: [
      { q: 'Dívida que vence em fevereiro de 2028', r: 1, e: 'Passa do fim de 2027.' }, { q: 'Dívida que vence em dezembro de 2027', r: 0, e: 'Está no exercício seguinte.' }] },
    { id: 'jf-j3', tipo: 'liga', t: 'Onde fica o imóvel?', op: ['Estoque', 'Imobilizado', 'Investimento'], itens: [
      { q: 'A sede da empresa', r: 1, e: 'É usado na atividade.' }, { q: 'Alugado a outra empresa', r: 2, e: 'Rende aluguel.' }, { q: 'À venda, em uma construtora', r: 0, e: 'Vender imóveis é a atividade.' }] },
    { id: 'jf-j4', tipo: 'liga', t: 'Soma ou diminui no PL?', op: ['Soma', 'Diminui'], itens: [
      { q: 'Ações em tesouraria', r: 1, e: 'A empresa comprou as próprias ações.' }, { q: 'Reserva de lucros', r: 0, e: 'É lucro guardado.' }] },
    { id: 'jf-j5', tipo: 'liga', t: 'Qual critério?', op: ['Valor justo', 'Custo ou mercado, o menor'], itens: [
      { q: 'Estoque de mercadorias', r: 1, e: 'A lei usa o menor.' }, { q: 'Ações para vender logo', r: 0, e: 'São para negociação.' }] }
  ],
  fonte: {
    b178: { r: 'Lei 6.404/1976, art. 178', u: S, t: '§ 1º No ativo, as contas serão dispostas em ordem <b>decrescente de grau de liquidez</b> dos elementos nelas registrados, nos seguintes grupos: I – ativo <b>circulante</b>; e II – ativo <b>não circulante</b>, composto por ativo realizável a longo prazo, investimentos, imobilizado e intangível. § 2º No passivo, as contas serão classificadas nos seguintes grupos: I – passivo circulante; II – passivo não circulante; e III – patrimônio líquido, dividido em <b>capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria e prejuízos acumulados</b>. § 3º Os saldos devedores e credores que a companhia não tiver direito de compensar serão classificados <b>separadamente</b>.' },
    b179: { r: 'Lei 6.404/1976, art. 179', u: S, t: 'I - no ativo <b>circulante</b>: as disponibilidades, os direitos realizáveis no curso do <b>exercício social subseqüente</b> e as aplicações de recursos em despesas do exercício seguinte; II - no ativo <b>realizável a longo prazo</b>: os direitos realizáveis após o término do exercício seguinte, assim como os derivados de vendas, adiantamentos ou empréstimos a sociedades <b>coligadas ou controladas</b> (artigo 243), <b>diretores, acionistas</b> ou participantes no lucro da companhia, que não constituírem negócios usuais na exploração do objeto da companhia; III - em <b>investimentos</b>: as participações permanentes em outras sociedades e os direitos de qualquer natureza, não classificáveis no ativo circulante, e que <b>não se destinem à manutenção da atividade</b> […]; IV – no ativo <b>imobilizado</b>: os direitos que tenham por objeto bens <b>corpóreos</b> destinados à manutenção das atividades […]; VI – no <b>intangível</b>: os direitos que tenham por objeto bens <b>incorpóreos</b> […]. Parágrafo único. Na companhia em que o <b>ciclo operacional</b> da empresa tiver duração maior que o exercício social, a classificação no circulante ou longo prazo terá por base o <b>prazo desse ciclo</b>.' },
    b180: { r: 'Lei 6.404/1976, art. 180', u: S, t: 'Artigo 180. As obrigações da companhia, inclusive financiamentos para aquisição de direitos do ativo não circulante, serão classificadas no passivo <b>circulante</b>, quando se vencerem no <b>exercício seguinte</b>, e no passivo <b>não circulante</b>, se tiverem vencimento em <b>prazo maior</b> […]' },
    b182: { r: 'Lei 6.404/1976, art. 182, caput e §§ 4º e 5º', u: S, t: 'Artigo 182. A conta do capital social discriminará o montante subscrito e, por <b>dedução</b>, a parcela <b>ainda não realizada</b>. […] § 4º Serão classificados como reservas de lucros as contas constituídas pela apropriação de lucros da companhia. § 5º As <b>ações em tesouraria</b> deverão ser destacadas no balanço como <b>dedução</b> da conta do patrimônio líquido que registrar a origem dos recursos aplicados na sua aquisição.' },
    b183: { r: 'Lei 6.404/1976, arts. 183, I, a, II, V e VIII, e 184, II e III', u: S, t: 'I - as aplicações em instrumentos financeiros […]: a) pelo seu <b>valor justo</b>, quando se tratar de aplicações destinadas à <b>negociação</b> ou disponíveis para venda; […] II - os direitos que tiverem por objeto mercadorias e produtos do comércio da companhia […], pelo <b>custo</b> de aquisição ou produção, deduzido de provisão para ajustá-lo ao valor de <b>mercado, quando este for inferior</b>; […] V - os direitos classificados no imobilizado, pelo custo de aquisição, deduzido do saldo da respectiva conta de <b>depreciação</b>, amortização ou exaustão; […] VIII – os elementos do ativo decorrentes de operações de <b>longo prazo</b> serão ajustados a <b>valor presente</b>, sendo os demais ajustados quando houver <b>efeito relevante</b>. Artigo 184 […] II - as obrigações em <b>moeda estrangeira</b> […] serão convertidas em moeda nacional à taxa de câmbio em vigor na <b>data do balanço</b>; III – as obrigações […] classificados no passivo não circulante serão ajustados ao seu valor presente […]' }
  },
  lei: [['b178'], ['b179', 'b180'], ['b179'], ['b178', 'b182'], ['b183']],
  subs: [['fot', 'A foto do patrimônio'], ['cir', 'Circulante ou não'], ['anc', 'Ativo não circulante'], ['ppl', 'Passivo e PL'], ['ava', 'Critérios de avaliação']],
  tec: [],
  cards: [
    { id: 'jf-c1', f: 'Ordem das contas do ativo?', v: 'Liquidez <b>decrescente</b>' },
    { id: 'jf-c2', f: 'Quatro subgrupos do ativo não circulante?', v: 'Longo prazo, investimentos, imobilizado, intangível' },
    { id: 'jf-c3', f: 'O ativo diferido ainda existe?', v: '<b>Não</b>' },
    { id: 'jf-c4', f: 'Qual é a linha de corte do circulante?', v: 'Fim do <b>exercício seguinte</b>' },
    { id: 'jf-c5', f: 'Ciclo operacional maior que o exercício?', v: 'Vale o prazo do <b>ciclo</b>' },
    { id: 'jf-c6', f: 'Empréstimo a sócio: onde fica?', v: 'Realizável a <b>longo prazo</b>' },
    { id: 'jf-c7', f: 'Imobilizado × intangível?', v: '• Imobilizado: se <b>toca</b><br>• Intangível: <b>não</b> se toca' },
    { id: 'jf-c8', f: 'Imóvel para aluguel?', v: '<b>Investimentos</b>' },
    { id: 'jf-c9', f: 'O que diminui o PL?', v: 'Tesouraria, prejuízos e capital <b>não pago</b>' },
    { id: 'jf-c10', f: 'Adiantamento recebido de cliente?', v: '<b>Passivo</b>' },
    { id: 'jf-c11', f: 'Como avaliar o estoque?', v: 'Custo ou mercado, o <b>menor</b>' },
    { id: 'jf-c12', f: 'Quando ajustar a valor presente?', v: '• Longo prazo: <b>sempre</b><br>• Curto: se for <b>relevante</b>' },
    { id: 'jf-c13', f: 'Dívida em dólar: qual câmbio?', v: 'O da <b>data do balanço</b>' },
    { id: 'jf-c14', f: 'Qual norma substituiu o CPC 26?', v: 'O <b>CPC 51</b>, a partir de 2027' },
    { id: 'jf-c15', f: 'Ação comprada para vender logo?', v: '<b>Circulante</b>, a valor justo' }
  ],
  questoes: [
    { id: 'jf-ce01', b: 'Cebraspe', tipo: 'CE', s: 'fot', d: 2, k: 'jf-c1', l: ['b178'], pg: 'i', q: 'No ativo, as contas são dispostas em ordem crescente de grau de liquidez.', gab: 'E', x: ['crescente', 'decrescente'], com: '<b>O correto seria:</b> primeiro vem o que vira dinheiro <b>mais rápido</b>.' },
    { id: 'jf-ce02', b: 'Cebraspe', tipo: 'CE', s: 'cir', d: 3, k: 'jf-c5', l: ['b179'], q: 'Em uma empresa cujo ciclo operacional dura três anos, a classificação entre circulante e longo prazo segue o prazo desse ciclo.', gab: 'C', com: 'Vale quando o ciclo é <b>maior</b> que o exercício social.' },
    { id: 'jf-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cir', d: 3, k: 'jf-c4', l: ['b180'], pg: 'x', q: 'Um financiamento usado para comprar uma máquina fica sempre no passivo não circulante, pois a máquina é ativo não circulante.', gab: 'E', x: ['sempre no passivo não circulante, pois a máquina é ativo não circulante', 'no passivo circulante, se vencer no exercício seguinte'], com: '<b>O correto seria:</b> o que decide é o <b>prazo da dívida</b>, e não o bem comprado.' },
    { id: 'jf-ce04', b: 'Cebraspe', tipo: 'CE', s: 'anc', d: 3, k: 'jf-c6', l: ['b179'], pg: 't', q: 'O empréstimo feito a um diretor, fora dos negócios usuais da companhia, fica no ativo circulante quando vence em três meses.', gab: 'E', x: ['ativo circulante quando vence', 'realizável a longo prazo mesmo que vença'], com: '<b>O correto seria:</b> a regra olha <b>quem</b> recebeu o dinheiro.' },
    { id: 'jf-ce05', b: 'Cebraspe', tipo: 'CE', s: 'anc', d: 2, k: 'jf-c7', l: ['b179'], q: 'Uma marca comprada para uso na atividade da empresa é classificada no intangível.', gab: 'C', com: 'A marca é bem <b>incorpóreo</b>.' },
    { id: 'jf-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ppl', d: 3, k: 'jf-c9', l: ['b182'], q: 'As ações em tesouraria aparecem no balanço como dedução da conta do patrimônio líquido de onde saiu o dinheiro para comprá-las.', gab: 'C', com: 'Elas <b>diminuem</b> o patrimônio líquido.' },
    { id: 'jf-ce07', b: 'Cebraspe', tipo: 'CE', s: 'ppl', d: 3, k: 'jf-c10', l: ['b180'], pg: 'c', q: 'O dinheiro recebido de um cliente por mercadoria ainda não entregue é receita do período.', gab: 'E', x: ['receita do período', 'passivo da empresa'], com: '<b>O correto seria:</b> a empresa ainda <b>deve</b> a entrega.' },
    { id: 'jf-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ava', d: 3, k: 'jf-c12', l: ['b183'], q: 'Os elementos do ativo de longo prazo são ajustados a valor presente; os demais, só quando o efeito for relevante.', gab: 'C', com: 'No passivo, a lógica é a <b>mesma</b>.' },
    { id: 'jf-ce09', b: 'Cebraspe', tipo: 'CE', s: 'fot', d: 3, k: 'jf-c14', q: 'Para exercícios iniciados a partir de 1º de janeiro de 2027, a apresentação das demonstrações segue o CPC 51, no lugar do CPC 26.', gab: 'C', com: 'A divisão entre circulante e não circulante <b>continua</b>.' },
    { id: 'jf-fgv01', b: 'FGV', tipo: 'ME', s: 'cir', d: 3, k: 'jf-c4', l: ['b180'], pg: 'c-ccc', q: 'Em 31/12/2026, uma empresa deve R$ 144.000, sem juros, em 36 parcelas mensais de R$ 4.000. A primeira vence em janeiro de 2027. No balanço dessa data, a dívida aparece assim:',
      alt: ['tudo no circulante, por R$ 144.000;', 'R$ 48.000 no circulante e R$ 96.000 no não circulante;', 'tudo no não circulante, por R$ 144.000;', 'R$ 96.000 no circulante e R$ 48.000 no não circulante;', 'R$ 4.000 no circulante e R$ 140.000 no não circulante.'], gab: 1, com: 'As <b>12</b> parcelas de 2027 somam R$ 48.000.', ex: ['As parcelas de 2028 e 2029 passam do exercício seguinte.', '', 'As parcelas de 2027 são de curto prazo.', 'Os grupos estão trocados.', 'Isso separa só a primeira parcela.'] },
    { id: 'jf-fgv02', b: 'FGV', tipo: 'ME', s: 'anc', d: 3, k: 'jf-c8', l: ['b179'], pg: 'cccc-', q: 'Uma rede de farmácias é dona de um prédio que não usa e que está alugado a uma escola. No balanço da rede, o prédio fica em:',
      alt: ['realizável a longo prazo;', 'imobilizado;', 'estoques;', 'intangível;', 'investimentos.'], gab: 4, com: 'O bem não serve à <b>atividade</b> da empresa.', ex: ['Não é um direito a receber.', 'O prédio não é usado na atividade.', 'A rede não vende imóveis.', 'O prédio é bem corpóreo.', ''] },
    { id: 'jf-fgv03', b: 'FGV', tipo: 'ME', s: 'ppl', d: 3, k: 'jf-c9', l: ['b182'], pg: '-cccc', q: 'Uma companhia tem capital subscrito de R$ 200.000, dos quais R$ 30.000 ainda não foram pagos pelos sócios. Tem também reservas de lucros de R$ 45.000 e ações em tesouraria de R$ 10.000. O patrimônio líquido é de:',
      alt: ['R$ 205.000;', 'R$ 215.000;', 'R$ 225.000;', 'R$ 265.000;', 'R$ 285.000.'], gab: 0, com: '200.000 − 30.000 + 45.000 − 10.000.', ex: ['', 'Esqueceu as ações em tesouraria.', 'Somou as ações em tesouraria.', 'Somou o capital não pago.', 'Somou tudo.'] },
    { id: 'jf-fgv04', b: 'FGV', tipo: 'ME', s: 'ava', d: 3, k: 'jf-c13', l: ['b183'], pg: 'ccc-c', q: 'Uma empresa deve US$ 10.000. O dólar valia R$ 5,00 no dia do contrato, R$ 5,20 na média do ano e R$ 5,40 na data do balanço. A dívida aparece no balanço por:',
      alt: ['R$ 4.000;', 'R$ 50.000;', 'R$ 52.000;', 'R$ 54.000;', 'R$ 104.000.'], gab: 3, com: 'Vale o câmbio da <b>data do balanço</b>.', ex: ['É só a variação do câmbio.', 'Usa o câmbio do contrato.', 'Usa o câmbio médio.', '', 'Soma dois valores da mesma dívida.'] },
    { id: 'jf-fgv05', b: 'FGV', tipo: 'ME', s: 'anc', d: 3, k: 'jf-c6', l: ['b179'], pg: 'cc-cc', q: 'Uma indústria de móveis emprestou R$ 15.000 a uma empresa controlada, para receber em 90 dias. Emprestar dinheiro não é negócio usual da indústria. O valor fica no:',
      alt: ['ativo circulante, por vencer em 90 dias;', 'ativo imobilizado, por ser aplicação duradoura;', 'realizável a longo prazo, por não ser negócio usual;', 'subgrupo investimentos, por envolver a controlada;', 'patrimônio líquido, como redução das reservas.'], gab: 2, com: 'Coligadas e controladas entram na regra <b>especial</b>.', ex: ['A regra especial afasta o prazo curto.', 'Não é bem corpóreo de uso.', '', 'Não é participação no capital dela.', 'É um direito, e não conta do PL.'] },
    { id: 'jf-fgv06', b: 'FGV', tipo: 'ME', s: 'fot', d: 3, k: 'jf-c3', l: ['b178'], pg: '-cccc', q: 'Ao revisar um balanço atual, o auditor encontrou um subgrupo que a Lei 6.404 já não prevê. Trata-se do:',
      alt: ['ativo diferido;', 'ativo intangível;', 'ativo imobilizado;', 'realizável a longo prazo;', 'ajuste de avaliação patrimonial.'], gab: 0, com: 'Ele foi <b>retirado</b> da lei.', ex: ['', 'Continua no não circulante.', 'Continua no não circulante.', 'Continua no não circulante.', 'Continua no patrimônio líquido.'] },
    { id: 'jf-fgv07', b: 'FGV', tipo: 'ME', s: 'ava', d: 3, k: 'jf-c15', l: ['b179', 'b183'], pg: 'ccc-c', q: 'Uma loja comprou ações de um banco para vender em poucas semanas e lucrar com a alta. No balanço, essas ações ficam no:',
      alt: ['realizável a longo prazo, por valor justo;', 'ativo circulante, pelo custo, sem ajuste;', 'subgrupo investimentos, pelo custo;', 'ativo circulante, por valor justo;', 'patrimônio líquido, como dedução.'], gab: 3, com: 'São para <b>negociar</b> logo.', ex: ['A venda será em semanas.', 'Para negociação, a lei manda usar valor justo.', 'Ali ficam as participações permanentes.', '', 'Isso vale para ações da própria empresa.'] },
    { id: 'jf-fcc01', b: 'FCC', tipo: 'ME', s: 'fot', d: 2, k: 'jf-c2', l: ['b178'], pg: 'c-ccc', q: 'O ativo não circulante é composto por',
      alt: ['disponibilidades, estoques, imobilizado e intangível.', 'realizável a longo prazo, investimentos, imobilizado e intangível.', 'realizável a longo prazo, permanente e diferido.', 'imobilizado, intangível e reservas de capital.', 'investimentos, imobilizado, intangível e diferido.'], gab: 1, com: 'São <b>quatro</b> subgrupos.', ex: ['Os dois primeiros são do circulante.', '', 'Os dois últimos saíram da lei.', 'As reservas são do patrimônio líquido.', 'O diferido não existe mais.'] },
    { id: 'jf-fcc02', b: 'FCC', tipo: 'ME', s: 'cir', d: 3, k: 'jf-c4', l: ['b179'], pg: 'cccc-', q: 'O exercício social de uma empresa vai de janeiro a dezembro. No balanço de 31/12/2026, fica no ativo circulante, em regra, o direito a receber em',
      alt: ['fevereiro de 2028.', 'março de 2028.', 'dezembro de 2028.', 'janeiro de 2029.', 'novembro de 2027.'], gab: 4, com: 'O limite é o fim de <b>2027</b>.', ex: ['Passa do exercício seguinte.', 'Passa do exercício seguinte.', 'Passa do exercício seguinte.', 'Passa do exercício seguinte.', ''] },
    { id: 'jf-fcc03', b: 'FCC', tipo: 'ME', s: 'anc', d: 2, k: 'jf-c7', l: ['b179'], pg: 'cc-cc', q: 'É classificado no imobilizado',
      alt: ['o caminhão à venda em uma concessionária.', 'o software usado na gestão da empresa.', 'o caminhão usado nas entregas da empresa.', 'a participação permanente em outra sociedade.', 'o fundo de comércio adquirido.'], gab: 2, com: 'O bem se <b>toca</b> e serve à atividade.', ex: ['É estoque.', 'É incorpóreo: intangível.', '', 'É investimento.', 'É intangível.'] },
    { id: 'jf-fcc04', b: 'FCC', tipo: 'ME', s: 'ppl', d: 2, k: 'jf-c9', l: ['b178'], pg: '-cccc', q: 'Reduz o total do patrimônio líquido a conta',
      alt: ['prejuízos acumulados.', 'reservas de lucros.', 'reservas de capital.', 'capital social realizado.', 'fornecedores.'], gab: 0, com: 'Ela entra com <b>sinal de menos</b>.', ex: ['', 'Soma ao total.', 'Soma ao total.', 'Soma ao total.', 'É passivo, fora do patrimônio líquido.'] },
    { id: 'jf-fcc05', b: 'FCC', tipo: 'ME', s: 'ava', d: 2, k: 'jf-c11', l: ['b183'], pg: 'ccc-c', q: 'Segundo a Lei 6.404, as mercadorias são avaliadas pelo custo de aquisição,',
      alt: ['sem nenhum ajuste posterior.', 'ajustado ao valor de mercado, quando este for superior.', 'somado à margem de lucro esperada.', 'ajustado ao valor de mercado, quando este for inferior.', 'deduzido da depreciação acumulada.'], gab: 3, com: 'Entre custo e mercado, fica o <b>menor</b>.', ex: ['Há ajuste quando o mercado é inferior.', 'O ajuste é só para baixo.', 'O lucro só aparece na venda.', '', 'A depreciação é do imobilizado.'] },
    { id: 'jf-fcc06', b: 'FCC', tipo: 'ME', s: 'ppl', d: 3, k: 'jf-c10', l: ['b180'], pg: 'c-ccc', q: 'Uma escola recebeu em dezembro as mensalidades de fevereiro. No balanço de dezembro, o valor recebido',
      alt: ['é receita, pois o dinheiro já entrou.', 'é passivo, pois a escola deve o serviço.', 'reduz o ativo circulante.', 'não é registrado até fevereiro.', 'é reserva de lucros, pois é ganho futuro.'], gab: 1, com: 'A aula ainda será <b>dada</b>.', ex: ['Pela competência, falta prestar o serviço.', '', 'O caixa aumentou.', 'A entrada do dinheiro precisa ser registrada.', 'Reserva vem de lucro já apurado.'] },
    { id: 'jf-fcc07', b: 'FCC', tipo: 'ME', s: 'cir', d: 3, k: 'jf-c5', l: ['b179'], pg: 'cccc-', q: 'Um estaleiro leva quatro anos para construir e entregar cada navio. Para separar circulante e longo prazo, a empresa deve usar',
      alt: ['o prazo do maior empréstimo.', 'o prazo de doze meses, em qualquer caso.', 'o prazo escolhido pelos sócios.', 'a vida útil do navio.', 'a duração do ciclo operacional.'], gab: 4, com: 'É a <b>exceção</b> do parágrafo único do artigo 179.', ex: ['A dívida não define o ciclo.', 'O ciclo maior afasta essa base.', 'A lei fixa o critério.', 'Ela não define o grupo.', ''] },
    { id: 'jf-fcc08', b: 'FCC', tipo: 'ME', s: 'ava', d: 1, k: 'jf-c12', l: ['b183'], pg: 'cc-cc', q: 'As obrigações classificadas no passivo não circulante são',
      alt: ['registradas sem nenhum ajuste.', 'ajustadas ao custo de reposição.', 'ajustadas ao valor presente.', 'reduzidas pela depreciação.', 'avaliadas pela cotação da moeda no dia do contrato.'], gab: 2, com: 'Em item de longo prazo, o ajuste é <b>sempre</b> feito.', ex: ['A lei manda ajustar.', 'Esse critério não é do passivo.', '', 'A depreciação é do ativo.', 'Vale a taxa da data do balanço, se houver moeda estrangeira.'] }
  ]
});
})();

/* Central de Estudos — Contabilidade Geral › Instrumentos financeiros e valor justo. Conteúdo autoral; ids FIXOS. */
(() => {
const S = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-financeiros', revisado: '2026-12-27', conferido: '2026-12-27',
  fontes: 'Lei 6.404/1976, art. 183, conferido no Planalto; CPC 48, CPC 39 e CPC 46 (NBC TG 48, 39 e 46), em resumo nosso; exemplos e questões próprios',
  resumo: [
    { t: '📄 O que é instrumento financeiro', ini: 'é um contrato com dois lados.', h: `
      <p><b>De um lado</b> nasce um <b>ativo</b> financeiro. <b>Do outro</b>, uma <b>dívida</b> ou uma <b>ação</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>É</th><th>Não é</th></tr></thead><tbody>
      <tr><td>Dinheiro, <b>clientes</b></td><td><b>Estoque</b>, máquina</td></tr>
      <tr><td>Título de dívida, <b>empréstimo</b></td><td><b>Imposto</b> a pagar: vem da lei</td></tr>
      <tr><td><b>Ações</b> de outra empresa</td><td><b>Despesa</b> paga antes</td></tr></tbody></table></div>
      <p><b>Derivativo</b> é um contrato que:</p>
      <ul><li>tem valor ligado a <b>outra coisa</b>, como dólar ou juros;</li><li>custa <b>pouco ou nada</b> no início;</li><li>é acertado <b>no futuro</b>.</li></ul>` },
    { t: '🗂️ Três gavetas para o ativo', ini: 'para títulos de dívida, faça duas perguntas.', h: `
      <p><b>1.</b> O contrato paga <b>só principal e juros</b>? <b>2.</b> O que a empresa <b>pretende</b> fazer com o título?</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Plano</th><th>Gaveta</th></tr></thead><tbody>
      <tr><td><b>Receber</b> até o fim</td><td><b>Custo amorti&shy;zado</b></td></tr>
      <tr><td><b>Receber e vender</b></td><td>Valor justo por <b>outros resultados abran&shy;gentes</b></td></tr>
      <tr><td><b>Negociar</b>, ou outro caso</td><td>Valor justo pelo <b>resultado</b></td></tr></tbody></table></div>
      <p><b>Não paga só principal e juros?</b> Vai para a <b>última</b> gaveta.</p>
      <p><b>Ações:</b> a regra é a <b>última</b> gaveta. Se não forem para negociar, a empresa pode escolher <b>outros resultados abrangentes</b>. A escolha é feita no início e <b>não tem volta</b>.</p>
      <p><b>Mudou de gaveta?</b> Só se mudar o <b>modelo de negócios</b>.</p>` },
    { t: '🎢 Para onde vai a variação', ini: 'o juro sempre vai para o resultado. O que muda é o destino da variação de preço.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Gaveta</th><th>Variação de preço</th><th>Custo da compra</th></tr></thead><tbody>
      <tr><td><b>Custo amorti&shy;zado</b></td><td><b>Não</b> registra</td><td><b>Soma</b> ao ativo</td></tr>
      <tr><td><b>Outros resul&shy;tados</b></td><td><b>PL</b></td><td><b>Soma</b> ao ativo</td></tr>
      <tr><td><b>Resul&shy;tado</b></td><td><b>Resul&shy;tado</b></td><td><b>Despesa</b></td></tr></tbody></table></div>
      <p><b>Exemplo:</b> título de 40.000 que rendeu 4.000 de juros e hoje vale 45.000.</p>
      <ul><li><b>Custo amortizado:</b> 44.000.</li><li><b>Outros resultados:</b> 45.000. Resultado 4.000 e PL 1.000.</li><li><b>Resultado:</b> 45.000. Tudo no resultado: 5.000.</li></ul>
      <p><b>Na venda:</b> o que o título de <b>dívida</b> juntou no PL <b>vai</b> para o resultado. O das <b>ações</b> <b>não</b> vai.</p>` },
    { t: '🌧️ Perda esperada e dívidas', ini: 'não se espera o cliente falhar. A perda é estimada desde o começo.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Risco do cliente</th><th>Perda olhada</th></tr></thead><tbody>
      <tr><td><b>Não subiu</b> muito</td><td>Próximos <b>12 meses</b></td></tr>
      <tr><td><b>Subiu</b> muito</td><td><b>Vida toda</b> do crédito</td></tr></tbody></table></div>
      <p><b>Vendas a prazo comuns:</b> usa-se direto a <b>vida toda</b>.</p>
      <p><b>Exemplo:</b> crédito de 100.000. Chance de falha de 5%. Se falhar, perde-se 40%. Perda esperada: <b>2.000</b>.</p>
      <p><b>Onde se aplica:</b> custo amortizado e <b>dívidas</b> em outros resultados abrangentes. <b>Ações</b> ficam fora.</p>
      <p><b>E o que a empresa deve?</b> Em regra, <b>custo amortizado</b>. Derivativos são a valor justo.</p>` },
    { t: '⚖️ O que é valor justo', ini: 'é o preço de saída, visto pelo mercado, e não pela empresa.', h: `
      <p><b>Definição:</b> o preço que se <b>receberia</b> pela venda de um ativo, em negócio <b>não forçado</b>, na data da medição.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nível</th><th>De onde vem</th></tr></thead><tbody>
      <tr><td><b>1</b></td><td>Preço de item <b>idêntico</b> em mercado ativo</td></tr>
      <tr><td><b>2</b></td><td>Outro dado que se pode <b>observar</b>: item <b>parecido</b></td></tr>
      <tr><td><b>3</b></td><td>Dado que <b>não</b> se observa: estimativa da empresa</td></tr></tbody></table></div>
      <p><b>Prioridade:</b> nível 1. O 3 é o último recurso.</p>
      <p><b>Qual mercado?</b> O <b>principal</b>: o de maior volume. Se não houver, o mais <b>vantajoso</b>.</p>
      <p><b>Custo da venda</b> não reduz o valor justo. Já o <b>transporte</b> até o mercado reduz, se o lugar faz parte do item.</p>` }
  ],
  bizus: ['Sem contrato, não é instrumento financeiro.', 'Receber; receber e vender; negociar.', 'Juro vai sempre para o resultado.', 'Risco subiu muito: olhe a vida toda.', 'Nível 1: idêntico. Nível 3: estimado.'],
  jogos: [
    { id: 'jt-j1', tipo: 'liga', t: 'É instrumento financeiro?', op: ['É', 'Não é'], itens: [
      { q: 'Imposto a pagar', r: 1, e: 'Vem da lei, e não de contrato.' }, { q: 'Contas a receber de clientes', r: 0, e: 'É direito de receber dinheiro.' }] },
    { id: 'jt-j2', tipo: 'liga', t: 'Qual gaveta?', op: ['Custo amortizado', 'Outros resultados', 'Resultado'], itens: [
      { q: 'Título para receber juros e também vender', r: 1, e: 'O plano tem os dois objetivos.' }, { q: 'Título para receber até o fim', r: 0, e: 'O preço de mercado não importa.' }, { q: 'Título para negociar', r: 2, e: 'O ganho está na variação do preço.' }] },
    { id: 'jt-j3', tipo: 'liga', t: 'Ativo a valor justo pelo resultado', op: ['Resultado', 'Patrimônio líquido'], itens: [
      { q: 'O preço subiu', r: 0, e: 'O ganho aparece na hora.' }, { q: 'O mesmo, se fosse por outros resultados abrangentes', r: 1, e: 'Espera no patrimônio líquido.' }] },
    { id: 'jt-j4', tipo: 'liga', t: 'Que perda olhar?', op: ['12 meses', 'Vida toda'], itens: [
      { q: 'O risco do cliente subiu muito', r: 1, e: 'A estimativa fica mais ampla.' }, { q: 'O risco segue como no início', r: 0, e: 'Basta o próximo ano.' }] },
    { id: 'jt-j5', tipo: 'liga', t: 'Que nível?', op: ['Nível 1', 'Nível 2', 'Nível 3'], itens: [
      { q: 'Projeção feita pela própria empresa', r: 2, e: 'O mercado não mostra esse dado.' }, { q: 'Cotação da mesma ação na bolsa', r: 0, e: 'Item idêntico, mercado ativo.' }, { q: 'Preço de um título parecido', r: 1, e: 'Dá para observar, mas não é idêntico.' }] }
  ],
  fonte: {
    s183: { r: 'Lei 6.404/1976, art. 183, I', u: S, t: 'I - as aplicações em <b>instrumentos financeiros</b>, inclusive <b>derivativos</b>, e em direitos e títulos de créditos, classificados no ativo circulante ou no realizável a longo prazo: a) pelo seu <b>valor justo</b>, quando se tratar de aplicações destinadas à <b>negociação</b> ou <b>disponíveis para venda</b>; e b) pelo valor de <b>custo de aquisição</b> ou valor de emissão, <b>atualizado</b> conforme disposições legais ou contratuais, ajustado ao valor provável de realização, quando este for inferior, no caso das <b>demais</b> aplicações e os direitos e títulos de crédito;' },
    s183b: { r: 'Lei 6.404/1976, art. 183, § 1º, d', u: S, t: 'd) dos instrumentos financeiros, o valor que pode se obter em um <b>mercado ativo</b>, decorrente de transação <b>não compulsória</b> realizada entre partes <b>independentes</b>; e, na ausência de um mercado ativo para um determinado instrumento financeiro: 1) o valor que se pode obter em um mercado ativo com a negociação de <b>outro instrumento</b> financeiro de natureza, prazo e risco <b>similares</b>; 2) o <b>valor presente</b> líquido dos fluxos de caixa futuros […]; ou 3) o valor obtido por meio de <b>modelos matemático-estatísticos</b> de precificação […]' }
  },
  lei: [[], ['s183'], [], [], ['s183b']],
  subs: [['oqe', 'O que é'], ['cat', 'As três categorias'], ['var', 'Para onde vai a variação'], ['per', 'Perda esperada e dívidas'], ['vju', 'Valor justo']],
  tec: [],
  cards: [
    { id: 'jt-c1', f: 'O que é instrumento financeiro?', v: '<b>Contrato</b>: ativo para um, dívida ou ação para o outro' },
    { id: 'jt-c2', f: 'O que é derivativo?', v: 'Valor ligado a <b>outra coisa</b>, custo inicial baixo, acerto <b>futuro</b>' },
    { id: 'jt-c3', f: 'Quando usar o custo amortizado?', v: 'Para <b>receber</b> só principal e juros' },
    { id: 'jt-c4', f: 'Título para receber e vender?', v: 'Valor justo por <b>outros resultados abrangentes</b>' },
    { id: 'jt-c5', f: 'Título para negociar?', v: 'Valor justo pelo <b>resultado</b>' },
    { id: 'jt-c6', f: 'Ações que não são para negociar?', v: 'Pode escolher <b>outros resultados abrangentes</b>, sem volta' },
    { id: 'jt-c7', f: 'Quando o ativo muda de categoria?', v: 'Só se mudar o <b>modelo de negócios</b>' },
    { id: 'jt-c8', f: 'Para onde vai a variação de preço?', v: '• Pelo resultado: <b>resultado</b><br>• Outros resultados: <b>PL</b>' },
    { id: 'jt-c9', f: 'Custo de transação na compra?', v: '<b>Soma</b> ao ativo<br>Se for pelo resultado, é <b>despesa</b>' },
    { id: 'jt-c10', f: 'O que é perda esperada?', v: 'Valor <b>×</b> chance de falha <b>×</b> parte perdida' },
    { id: 'jt-c11', f: 'Perda: 12 meses ou vida toda?', v: '• Risco estável: <b>12 meses</b><br>• Risco subiu muito: <b>vida toda</b>' },
    { id: 'jt-c12', f: 'Como medir as dívidas da empresa?', v: 'Em regra, <b>custo amortizado</b>' },
    { id: 'jt-c13', f: 'O que é valor justo?', v: 'Preço de <b>saída</b>, em negócio <b>não forçado</b>' },
    { id: 'jt-c14', f: 'Três níveis do valor justo?', v: '• 1: <b>idêntico</b><br>• 2: observável<br>• 3: <b>não</b> observável' },
    { id: 'jt-c15', f: 'Custo de venda e transporte no valor justo?', v: '• Venda: <b>não</b> reduz<br>• Transporte: <b>reduz</b>, se o lugar importa' }
  ],
  questoes: [
    { id: 'jt-ce01', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jt-c1', q: 'O imposto a pagar não é instrumento financeiro, porque a obrigação nasce da lei, e não de um contrato.', gab: 'C', com: 'Instrumento financeiro é sempre <b>contrato</b>.' },
    { id: 'jt-ce02', b: 'Cebraspe', tipo: 'CE', s: 'oqe', d: 3, k: 'jt-c2', q: 'O derivativo exige pouco ou nenhum investimento no início e é liquidado em data futura.', gab: 'C', com: 'O valor dele depende de <b>outra variável</b>, como o dólar.' },
    { id: 'jt-ce03', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 3, k: 'jt-c3', pg: 'i', q: 'O título mantido só para receber principal e juros é medido a valor justo pelo resultado.', gab: 'E', x: ['a valor justo pelo resultado', 'ao custo amortizado'], com: '<b>O correto seria:</b> a gaveta depende do <b>plano</b> da empresa e do tipo de pagamento.' },
    { id: 'jt-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cat', d: 3, k: 'jt-c7', pg: 'x', q: 'A empresa pode mudar a categoria do ativo financeiro só porque o preço caiu.', gab: 'E', x: ['pode', 'não pode'], com: '<b>O correto seria:</b> a mudança exige alteração no <b>modelo de negócios</b>.' },
    { id: 'jt-ce05', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'jt-c8', pg: 't', q: 'No título de dívida a valor justo por outros resultados abrangentes, os juros vão para o patrimônio líquido.', gab: 'E', x: ['o patrimônio líquido', 'o resultado'], com: '<b>O correto seria:</b> só a <b>variação de preço</b> espera no patrimônio líquido.' },
    { id: 'jt-ce06', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'jt-c11', q: 'Se o risco de crédito aumentou muito desde o início, a perda esperada deve considerar toda a vida do instrumento.', gab: 'C', com: 'Sem esse aumento, basta olhar <b>12 meses</b>.' },
    { id: 'jt-ce07', b: 'Cebraspe', tipo: 'CE', s: 'vju', d: 3, k: 'jt-c14', pg: 'c', q: 'O preço cotado em mercado ativo para um item idêntico é informação de nível 3.', gab: 'E', x: ['nível 3', 'nível 1'], com: '<b>O correto seria:</b> quanto <b>menor</b> o número, mais confiável é o dado.' },
    { id: 'jt-ce08', b: 'Cebraspe', tipo: 'CE', s: 'vju', d: 3, k: 'jt-c15', q: 'Os custos de transação da venda não são descontados do valor justo.', gab: 'C', com: 'Eles são do <b>negócio</b>, e não do item.' },
    { id: 'jt-ce09', b: 'Cebraspe', tipo: 'CE', s: 'vju', d: 2, k: 'jt-c13', q: 'O valor justo é medido pela visão dos participantes do mercado, e não pela intenção da própria empresa.', gab: 'C', com: 'Por isso não importa se a empresa <b>quer</b> ou não vender.' },
    { id: 'jt-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'jt-c9', pg: 'cccc-', q: 'Uma empresa comprou um título por R$ 50.000 e pagou R$ 1.000 de custos de transação, para mantê-lo ao custo amortizado. A taxa efetiva é de 10% ao ano, e nada foi recebido no primeiro ano. O saldo ao fim desse ano é de:',
      alt: ['R$ 50.000;', 'R$ 51.000;', 'R$ 55.000;', 'R$ 56.000;', 'R$ 56.100.'], gab: 4, com: '51.000 mais <b>10%</b>.', ex: ['Esquece os juros e os custos.', 'Esquece os juros.', 'Esquece os custos de transação.', 'Calcula os juros só sobre 50.000.', ''] },
    { id: 'jt-fgv02', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'jt-c9', pg: 'c-ccc', q: 'Uma empresa comprou ações por R$ 20.000 para negociar e pagou R$ 300 de corretagem. No fim do mês, as ações valiam R$ 23.000. O efeito líquido no resultado do mês é um ganho de:',
      alt: ['R$ 300;', 'R$ 2.700;', 'R$ 3.000;', 'R$ 3.300;', 'R$ 20.300.'], gab: 1, com: '3.000 de valorização menos <b>300</b> de despesa.', ex: ['É só a corretagem, que é despesa.', '', 'Esquece a corretagem.', 'Soma a corretagem ao ganho.', 'É o total gasto na compra.'] },
    { id: 'jt-fgv03', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'jt-c8', pg: 'c-ccc', q: 'Um título de dívida de R$ 100.000, a valor justo por outros resultados abrangentes, rendeu R$ 10.000 de juros no ano, ainda não recebidos. No fim do ano, ele vale R$ 113.000. Sem outras perdas, o registro do ano deve ser de:',
      alt: ['R$ 3.000 no resultado e R$ 10.000 no patrimônio líquido;', 'R$ 10.000 no resultado e R$ 3.000 no patrimônio líquido;', 'R$ 10.000 no resultado, sem outro registro;', 'R$ 13.000 no resultado;', 'R$ 13.000 no patrimônio líquido.'], gab: 1, com: 'O juro vai para o <b>resultado</b>; o resto, para o patrimônio líquido.', ex: ['Os valores estão trocados.', '', 'Seria assim no custo amortizado.', 'Seria assim no valor justo pelo resultado.', 'Os juros passam pelo resultado.'] },
    { id: 'jt-fgv04', b: 'FGV', tipo: 'ME', s: 'per', d: 3, k: 'jt-c10', pg: 'cc-cc', q: 'Uma empresa tem R$ 200.000 a receber. Ela estima em 3% a chance de falta de pagamento e em 60% a parte que seria perdida. Sem ajuste pelo tempo, a perda esperada é de:',
      alt: ['R$ 360;', 'R$ 2.400;', 'R$ 3.600;', 'R$ 6.000;', 'R$ 120.000.'], gab: 2, com: '200.000 × 3% × <b>60%</b>.', ex: ['Erra a casa decimal dos 3%.', 'Usa os 40% que seriam recuperados.', '', 'Esquece a parte perdida.', 'Esquece a chance de falha.'] },
    { id: 'jt-fgv05', b: 'FGV', tipo: 'ME', s: 'vju', d: 3, k: 'jt-c15', pg: 'c-ccc', q: 'Uma saca de grãos seria vendida por R$ 1.000 no mercado principal. Levá-la até lá custa R$ 50, e a venda tem custo de transação de R$ 30. A localização é característica do produto. O valor justo é de:',
      alt: ['R$ 920;', 'R$ 950;', 'R$ 970;', 'R$ 1.000;', 'R$ 1.080.'], gab: 1, com: 'Só o <b>transporte</b> reduz o valor justo.', ex: ['Desconta também o custo de transação.', '', 'Desconta só o custo de transação.', 'Esquece o transporte.', 'Soma os custos ao preço.'] },
    { id: 'jt-fgv06', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'jt-c6', pg: 'cc-cc', q: 'Uma empresa comprou ações de outra, sem influência e sem plano de negociar. Ela quer que a variação de preço fique fora do resultado. Nesse caso, ela pode:',
      alt: ['medir as ações ao custo amortizado;', 'usar a equivalência patrimonial;', 'escolher, no início e sem volta, outros resultados abrangentes;', 'deixar de registrar a variação de preço;', 'escolher outros resultados abrangentes e mudar quando quiser.'], gab: 2, com: 'A opção existe para <b>ações</b> que não são para negociar.', ex: ['Ações não pagam principal e juros.', 'Falta influência significativa.', '', 'A medida continua sendo o valor justo.', 'A escolha não tem volta.'] },
    { id: 'jt-fgv07', b: 'FGV', tipo: 'ME', s: 'cat', d: 3, k: 'jt-c4', pg: '-cccc', q: 'Um banco mantém títulos que pagam só principal e juros. O plano dele é receber os juros e também vender parte dos títulos quando precisar de caixa. Esses títulos são medidos:',
      alt: ['a valor justo por outros resultados abrangentes;', 'ao custo amortizado;', 'a valor justo pelo resultado;', 'pelo custo histórico, sem juros;', 'pela equivalência patrimonial.'], gab: 0, com: 'O plano tem <b>dois</b> objetivos.', ex: ['', 'Exige o plano de só receber.', 'É a gaveta de quem negocia, ou dos demais casos.', 'Não é categoria da norma.', 'Vale para participações com influência.'] },
    { id: 'jt-fcc01', b: 'FCC', tipo: 'ME', s: 'cat', d: 2, k: 'jt-c5', pg: 'ccc-c', q: 'Os títulos comprados para negociação no curto prazo são medidos',
      alt: ['ao custo amortizado.', 'a valor justo por outros resultados abrangentes.', 'pelo custo histórico.', 'a valor justo pelo resultado.', 'pela equivalência patrimonial.'], gab: 3, com: 'O ganho buscado está na <b>variação do preço</b>.', ex: ['É para quem quer receber até o fim.', 'O plano não é receber e vender.', 'Não é categoria da norma.', '', 'Não há influência em jogo.'] },
    { id: 'jt-fcc02', b: 'FCC', tipo: 'ME', s: 'vju', d: 2, k: 'jt-c14', pg: 'c-ccc', q: 'Na hierarquia do valor justo, dado não observável é informação',
      alt: ['de nível 1.', 'de nível 3.', 'de nível 4.', 'que a norma proíbe usar.', 'de nível 2.'], gab: 1, com: 'É o <b>último</b> recurso.', ex: ['É o preço de item idêntico.', '', 'Esse nível não existe.', 'Ela é permitida, se faltar dado melhor.', 'É dado observável.'] },
    { id: 'jt-fcc03', b: 'FCC', tipo: 'ME', s: 'cat', d: 3, k: 'jt-c5', l: ['s183'], pg: 'cccc-', q: 'Pela Lei 6.404, as aplicações em instrumentos financeiros destinadas à negociação são avaliadas',
      alt: ['pelo valor de emissão.', 'pelo custo de aquisição atualizado.', 'pelo valor nominal.', 'pelo custo ou mercado, dos dois o menor.', 'pelo valor justo.'], gab: 4, com: 'A lei e o CPC <b>coincidem</b> nesse ponto.', ex: ['Vale para as demais aplicações.', 'Vale para as demais aplicações.', 'Não é o critério da lei.', 'É critério de estoques.', ''] },
    { id: 'jt-fcc04', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'jt-c12', pg: 'cc-cc', q: 'Os passivos financeiros, como os empréstimos tomados, são medidos, em regra,',
      alt: ['a valor justo por outros resultados abrangentes.', 'pelo valor de mercado de seus bens.', 'ao custo amortizado.', 'pelo valor original, sem juros.', 'pela perda esperada.'], gab: 2, com: 'A empresa pretende <b>pagar</b> o que foi contratado.', ex: ['É categoria de ativo.', 'Não mede a dívida.', '', 'Os juros são reconhecidos com o tempo.', 'Ela se aplica a créditos.'] },
    { id: 'jt-fcc05', b: 'FCC', tipo: 'ME', s: 'oqe', d: 2, k: 'jt-c1', pg: '-cccc', q: 'É exemplo de ativo financeiro',
      alt: ['a conta a receber de clientes.', 'a máquina da fábrica.', 'a marca comprada.', 'o estoque de mercadorias.', 'o seguro pago antes.'], gab: 0, com: 'É o direito <b>contratual</b> de receber dinheiro.', ex: ['', 'É imobilizado.', 'É intangível.', 'É bem para venda.', 'Dará direito a serviço, e não a dinheiro certo.'] },
    { id: 'jt-fcc06', b: 'FCC', tipo: 'ME', s: 'vju', d: 3, k: 'jt-c13', l: ['s183b'], pg: 'ccc-c', q: 'O valor justo de um instrumento financeiro é o que se obtém em mercado ativo por transação',
      alt: ['forçada, entre partes ligadas.', 'entre empresas do mesmo grupo.', 'feita em liquidação judicial.', 'não compulsória, entre partes independentes.', 'com o próprio emissor, em qualquer condição.'], gab: 3, com: 'Venda <b>às pressas</b> não serve de medida.', ex: ['A lei exige o contrário.', 'As partes devem ser independentes.', 'É venda forçada.', '', 'As partes devem ser independentes.'] },
    { id: 'jt-fcc07', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'jt-c11', pg: 'c-ccc', q: 'Quando o risco de crédito não aumentou de forma significativa desde o início, a perda esperada considera',
      alt: ['toda a vida do instrumento.', 'os próximos 12 meses.', 'só as parcelas já vencidas.', 'os últimos cinco anos.', 'apenas o dia do balanço.'], gab: 1, com: 'É o tratamento mais <b>leve</b>.', ex: ['Vale quando o risco subiu muito.', '', 'A perda é estimada antes do atraso.', 'A estimativa olha para a frente.', 'A estimativa cobre um período.'] },
    { id: 'jt-fcc08', b: 'FCC', tipo: 'ME', s: 'var', d: 1, k: 'jt-c8', pg: 'cccc-', q: 'No ativo medido a valor justo pelo resultado, a alta do preço é registrada',
      alt: ['só quando o ativo for vendido.', 'no passivo.', 'em reserva de capital.', 'no patrimônio líquido, sem passar pelo resultado.', 'como ganho no resultado.'], gab: 4, com: 'O nome da categoria já dá a <b>resposta</b>.', ex: ['O registro não espera a venda.', 'Não há dívida.', 'Não veio de sócios.', 'É o caso de outros resultados abrangentes.', ''] }
  ]
});
})();

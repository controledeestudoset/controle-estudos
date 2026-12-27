/* Central de Estudos — Contabilidade Geral › DRE e DRA. Conteúdo autoral; ids FIXOS. */
(() => {
const L = 'https://www.planalto.gov.br/ccivil_03/leis/l6404compilada.htm';
centralAdd({
  id: 'cg-dre', revisado: '2026-12-27', conferido: '2026-12-26',
  fontes: 'Lei 6.404/1976, arts. 187 e 189 a 191 · CPC 26, sobre a DRA e NBC TG 51 (CPC 51), que vale a partir de 2027 (resumo nosso)',
  resumo: [
    { t: '🎬 O que a DRE mostra', ini: 'o balanço é uma foto do patrimônio. A DRE é o filme do ano: mostra quanto a empresa ganhou, quanto gastou e o que sobrou.', h: `
      <p>Apresenta a formação do <b>lucro ou prejuízo</b> do exercício, de forma <b>dedutiva</b> (vertical).</p>
      <p><b>Regime de competência:</b> entram</p>
      <ul><li>as receitas <b>ganhas</b>, <b>mesmo sem recebimento</b> em dinheiro;</li>
      <li>os custos e as despesas <b>pagos ou incorridos</b> que correspondem a essas receitas.</li></ul>
      <p><b>Exemplo:</b> venda a prazo em dezembro é receita de <b>dezembro</b>, ainda que o cliente só pague em fevereiro.</p>` },
    { t: '🛒 Da receita bruta ao lucro bruto', ini: 'comece por tudo o que foi vendido, tire o que não é seu de verdade (devoluções, descontos e impostos da venda) e depois tire o que a mercadoria custou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Linha</th><th>Exemplo (R$)</th></tr></thead><tbody>
      <tr><td>Receita <b>bruta</b></td><td>500.000</td></tr>
      <tr><td>(−) Devoluções, abatimentos e descontos incondicionais</td><td>(20.000)</td></tr>
      <tr><td>(−) Tributos sobre vendas</td><td>(80.000)</td></tr>
      <tr><td>= Receita <b>líquida</b></td><td><b>400.000</b></td></tr>
      <tr><td>(−) CMV</td><td>(240.000)</td></tr>
      <tr><td>= <b>Lucro bruto</b></td><td><b>160.000</b></td></tr></tbody></table></div>
      <p><b>Não confunda os descontos:</b></p>
      <ul><li><b>Incondicional</b> (comercial, dado na nota): <b>dedução</b> da receita.</li>
      <li><b>Condicional</b> (financeiro, por pagar antes): <b>despesa financeira</b>.</li></ul>
      <p><b>CMV</b> = estoque inicial + compras líquidas − estoque final.</p>` },
    { t: '🧾 Do lucro bruto ao resultado antes do IR', ini: 'agora saem os gastos para a empresa funcionar: vendedores, escritório, juros. O que sobra é o lucro antes do imposto de renda.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Linha</th><th>Exemplo (R$)</th></tr></thead><tbody>
      <tr><td><b>Lucro bruto</b></td><td>160.000</td></tr>
      <tr><td>(−) Despesas com vendas</td><td>(30.000)</td></tr>
      <tr><td>(−) Despesas gerais e administrativas</td><td>(40.000)</td></tr>
      <tr><td>(−) Despesas financeiras, deduzidas das receitas</td><td>(10.000)</td></tr>
      <tr><td>(±) Outras receitas e despesas</td><td>0</td></tr>
      <tr><td>= <b>Resultado antes do IR</b></td><td><b>80.000</b></td></tr></tbody></table></div>
      <p><b>Frete:</b> na <b>compra</b>, entra no custo do estoque. Na <b>venda</b>, é despesa com vendas.</p>
      <p><b>Cuidado:</b> na Lei 6.404, as despesas financeiras líquidas entram no resultado <b>operacional</b>. O CPC 26 pede que apareça também o resultado <b>antes</b> das receitas e despesas financeiras.</p>
      <p><b>Novo:</b> para exercícios iniciados a partir de <b>1º de janeiro de 2027</b>, o <b>CPC 51</b> substitui o CPC 26. Receitas e despesas passam a ser separadas em <b>operacional</b>, <b>investimento</b>, <b>financiamento</b>, tributos sobre o lucro e operações descontinuadas. O <b>lucro operacional</b> vira linha obrigatória.</p>` },
    { t: '🍰 Participações e lucro líquido', ini: 'depois do imposto, algumas pessoas têm direito a uma fatia do lucro. Cada uma tira a sua parte do que sobrou da anterior.', h: `
      <p><b>Ordem:</b> <b>D</b>ebêntures → <b>E</b>mpregados → <b>A</b>dministradores → <b>P</b>artes beneficiárias → <b>F</b>undos de assistência ou previdência de empregados.</p>
      <p>Antes de qualquer participação, saem os <b>prejuízos acumulados</b> e o <b>IR</b>. O cálculo é <b>sucessivo</b>.</p>
      <p><b>Exemplo:</b> resultado após IR de R$ 60.000, prejuízo acumulado de R$ 10.000 e 10% para cada um dos três primeiros.</p>
      <ul><li>Base: 60.000 − 10.000 = 50.000</li><li>Debêntures: 5.000 (sobram 45.000)</li><li>Empregados: 4.500 (sobram 40.500)</li><li>Administradores: 4.050</li></ul>
      <p><b>Lucro líquido:</b> 60.000 − 13.550 = <b>R$ 46.450</b>.</p>
      <p>O prejuízo acumulado <b>só ajusta a base</b> das participações. Ele <b>não aparece</b> como linha da DRE.</p>` },
    { t: '🌐 DRA: resultado abrangente', ini: 'alguns ganhos e perdas ainda não passam pelo lucro do ano, mas já mudaram o patrimônio. A DRA junta tudo.', h: `
      <p><b>Resultado abrangente total</b> = resultado do período + <b>outros resultados abrangentes (ORA)</b>.</p>
      <p><b>São ORA, por exemplo:</b></p>
      <ul><li>ajuste de <b>conversão</b> de operação no exterior;</li><li>variação de ativos financeiros a <b>valor justo por ORA</b>;</li><li>ganhos e perdas <b>atuariais</b> de planos de benefício definido;</li><li>parcela eficaz do <b>hedge de fluxo de caixa</b>.</li></ul>
      <p>A DRA <b>começa pelo resultado</b> do período. <b>Não inclui</b> transações com os sócios, como aporte de capital e dividendos.</p>
      <p><b>Reclassificação:</b> alguns ORA passam depois pelo resultado; outros, como os ganhos atuariais, <b>não</b>.</p>` }
  ],
  bizus: ['Ganhou, entra. Recebeu? Tanto faz.', 'Desconto na nota: dedução. Desconto no boleto: despesa.', 'Frete de compra é custo; frete de venda é despesa.', 'DEAPF: cada um come do que o outro deixou.', 'DRA = DRE + ORA. Dinheiro de sócio não entra.'],
  jogos: [
    { id: 'dr-j1', tipo: 'separa', t: 'Entra na DRE de dezembro?', op: ['Entra', 'Não entra'], itens: [
      { q: 'Venda feita em dezembro para receber em março', r: 0, e: 'Receita ganha, mesmo sem recebimento.' }, { q: 'Adiantamento recebido por entrega futura', r: 1, e: 'É passivo até a entrega.' }, { q: 'Salário de dezembro pago em janeiro', r: 0, e: 'Despesa incorrida em dezembro.' }] },
    { id: 'dr-j2', tipo: 'liga', t: 'Onde classificar?', op: ['Dedução da receita', 'Custo', 'Despesa'], itens: [
      { q: 'Desconto incondicional', r: 0, e: 'Dado na própria nota.' }, { q: 'Desconto por pagamento antecipado do cliente', r: 2, e: 'É despesa financeira.' }, { q: 'Mercadoria entregue ao cliente', r: 1, e: 'É o CMV.' }, { q: 'ICMS sobre vendas', r: 0, e: 'Tributo sobre vendas.' }] },
    { id: 'dr-j3', tipo: 'separa', t: 'Muda o lucro bruto?', op: ['Muda', 'Não muda'], itens: [
      { q: 'Devolução de vendas', r: 0, e: 'Reduz a receita líquida.' }, { q: 'Salário da equipe administrativa', r: 1, e: 'Aparece depois do lucro bruto.' }, { q: 'Juros de empréstimo', r: 1, e: 'É despesa financeira.' }, { q: 'Aumento do CMV', r: 0, e: 'Reduz o lucro bruto.' }] },
    { id: 'dr-j4', tipo: 'caca', t: 'Ache a palavra que a banca trocou', itens: [
      { q: 'As participações são calculadas de forma sucessiva, começando pelos [empregados].', c: 'debenturistas', e: 'A ordem é DEAPF.' },
      { q: 'Os prejuízos acumulados são deduzidos [depois] de qualquer participação.', c: 'antes', e: 'Lei 6.404, art. 189.' }] },
    { id: 'dr-j5', tipo: 'liga', t: 'Aparece em quê?', op: ['Resultado do período', 'ORA', 'Nenhum dos dois'], itens: [
      { q: 'Ajuste de conversão de operação no exterior', r: 1, e: 'É outro resultado abrangente.' }, { q: 'Aporte de capital dos sócios', r: 2, e: 'Transação com os sócios.' }, { q: 'Despesa de aluguel', r: 0, e: 'Vai para a DRE.' }] }
  ],
  fonte: {
    a187: { r: 'Lei 6.404/1976, art. 187, I e II', u: L, t: 'A demonstração do resultado do exercício discriminará:<br>I - a <b>receita bruta</b> das vendas e serviços, as <b>deduções</b> das vendas, os <b>abatimentos</b> e os <b>impostos</b>;<br>II - a <b>receita líquida</b> das vendas e serviços, o <b>custo</b> das mercadorias e serviços vendidos e o <b>lucro bruto</b>;' },
    a187b: { r: 'Lei 6.404/1976, art. 187, III a V', u: L, t: 'III - as despesas com as <b>vendas</b>, as despesas <b>financeiras, deduzidas das receitas</b>, as despesas <b>gerais e administrativas</b>, e outras despesas operacionais;<br>IV – o <b>lucro ou prejuízo operacional</b>, as outras receitas e as outras despesas;<br>V - o resultado do exercício <b>antes do Imposto sobre a Renda</b> e a provisão para o imposto;' },
    a187c: { r: 'Lei 6.404/1976, art. 187, VI e VII', u: L, t: 'VI – as <b>participações</b> de <b>debêntures, empregados, administradores e partes beneficiárias</b>, mesmo na forma de instrumentos financeiros, e de instituições ou <b>fundos de assistência ou previdência de empregados</b>, que não se caracterizem como despesa;<br>VII - o <b>lucro ou prejuízo líquido</b> do exercício e o seu montante <b>por ação</b> do capital social.' },
    p1: { r: 'Lei 6.404/1976, art. 187, § 1º', u: L, t: 'Na determinação do resultado do exercício serão computados:<br>a) as receitas e os rendimentos <b>ganhos no período, independentemente da sua realização em moeda</b>; e<br>b) os custos, despesas, encargos e perdas, <b>pagos ou incorridos, correspondentes a essas receitas</b> e rendimentos.' },
    a189: { r: 'Lei 6.404/1976, art. 189', u: L, t: 'Do resultado do exercício serão deduzidos, <b>antes de qualquer participação</b>, os <b>prejuízos acumulados</b> e a <b>provisão para o Imposto sobre a Renda</b>.<br>Parágrafo único. o prejuízo do exercício será obrigatoriamente absorvido pelos lucros acumulados, pelas reservas de lucros e pela reserva legal, <b>nessa ordem</b>.' },
    a190: { r: 'Lei 6.404/1976, arts. 190 e 191', u: L, t: 'Art. 190. As participações estatutárias de empregados, administradores e partes beneficiárias serão determinadas, <b>sucessivamente e nessa ordem</b>, com base nos lucros que <b>remanescerem depois de deduzida a participação anteriormente calculada</b>.<br>Art. 191. <b>Lucro líquido</b> do exercício é o resultado do exercício que <b>remanescer depois de deduzidas as participações</b> de que trata o artigo 190.' }
  },
  lei: [['p1'], ['a187'], ['a187b'], ['a187c', 'a189', 'a190'], []],
  subs: [['com', 'Competência'], ['est', 'Estrutura da DRE'], ['par', 'Participações'], ['dra', 'DRA']],
  tec: [],
  cards: [
    { id: 'dr-c1', f: 'A receita entra na DRE quando é ganha ou quando é recebida?', v: 'Quando é <b>ganha</b> (competência).' },
    { id: 'dr-c2', f: 'Receita líquida = ?', v: 'Receita bruta − <b>deduções</b>, <b>abatimentos</b> e <b>tributos sobre vendas</b>.' },
    { id: 'dr-c3', f: 'Lucro bruto = ?', v: 'Receita líquida − <b>CMV</b>.' },
    { id: 'dr-c4', f: 'Desconto incondicional × condicional concedido?', v: '• Incondicional: <b>dedução</b> da receita<br>• Condicional: <b>despesa financeira</b>' },
    { id: 'dr-c5', f: 'CMV = ?', v: 'EI + compras líquidas − EF' },
    { id: 'dr-c6', f: 'Frete sobre compras × sobre vendas?', v: '• Compras: <b>custo</b> do estoque<br>• Vendas: <b>despesa</b>' },
    { id: 'dr-c7', f: 'Ordem das participações na DRE?', v: '<b>D</b>ebêntures, <b>E</b>mpregados, <b>A</b>dministradores, <b>P</b>artes beneficiárias, <b>F</b>undos.' },
    { id: 'dr-c8', f: 'O que sai antes de calcular as participações?', v: '<b>Prejuízos acumulados</b> e <b>IR</b>.' },
    { id: 'dr-c9', f: 'Resultado abrangente total = ?', v: 'Resultado do período + <b>ORA</b>.' },
    { id: 'dr-c10', f: 'Comissão de vendas de dezembro, paga em janeiro: despesa de quando?', v: 'De <b>dezembro</b> (competência).' },
    { id: 'dr-c11', f: 'O que a DRA <b>não</b> inclui?', v: 'Transações com os <b>sócios</b>: aportes e dividendos.' },
    { id: 'dr-c12', f: 'Prejuízo do exercício: ordem de absorção?', v: '• <b>Lucros acumulados</b><br>• <b>Reservas de lucros</b><br>• <b>Reserva legal</b>' },
    { id: 'dr-c13', f: 'O que a DRE informa junto do lucro líquido?', v: 'O montante <b>por ação</b>.' },
    { id: 'dr-c14', f: 'Recebi adiantado por serviço futuro. É receita?', v: '<b>Ainda não.</b> É passivo até prestar o serviço.' }
  ],
  questoes: [
    { id: 'dr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 1, k: 'dr-c1', l: ['p1'], pg: 'i', q: 'Na determinação do resultado do exercício, as receitas são computadas somente quando realizadas em moeda.', gab: 'E', x: ['somente quando realizadas em moeda', 'quando ganhas no período, independentemente da sua realização em moeda'], com: '<b>O correto seria:</b> quando <b>ganhas</b>, sem depender do recebimento. É o regime de <b>competência</b>.' },
    { id: 'dr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 1, k: 'dr-c4', pg: 'c', q: 'O desconto condicional concedido ao cliente que paga antes do vencimento é registrado como dedução da receita bruta.', gab: 'E', x: ['dedução da receita bruta', 'despesa financeira'], com: '<b>O correto seria:</b> <b>despesa financeira</b>. Dedução da receita é o desconto <b>incondicional</b>, dado na nota.' },
    { id: 'dr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'dr-c3', l: ['a187'], q: 'O aumento das despesas administrativas, mantidos os demais valores, não altera o lucro bruto do exercício.', gab: 'C', com: 'O lucro bruto é receita líquida menos custo. As despesas administrativas aparecem <b>depois</b> dele.' },
    { id: 'dr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 2, k: 'dr-c8', l: ['a189'], q: 'Os prejuízos acumulados são deduzidos do resultado do exercício antes do cálculo de qualquer participação.', gab: 'C', com: 'É o art. 189. A dedução serve para achar a <b>base</b> das participações, fora da estrutura da DRE.' },
    { id: 'dr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'dra', d: 1, k: 'dr-c9', q: 'O resultado abrangente total corresponde à soma do resultado do período com os outros resultados abrangentes.', gab: 'C', com: 'É a estrutura da DRA: parte do resultado do período e soma os <b>ORA</b>.' },
    { id: 'dr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'dra', d: 3, k: 'dr-c9', pg: 'm', q: 'A demonstração do resultado abrangente parte do resultado do período e inclui os outros resultados abrangentes e os aportes de capital feitos pelos sócios.', gab: 'E', x: ['e inclui os outros resultados abrangentes e os aportes de capital feitos pelos sócios', 'e inclui os outros resultados abrangentes, mas não os aportes de capital feitos pelos sócios'], com: '<b>O correto seria:</b> <b>sem</b> os aportes. Transações com os sócios, na condição de proprietários, vão para a <b>DMPL</b>.' },
    { id: 'dr-fgv01', b: 'FGV', tipo: 'ME', s: 'est', d: 2, k: 'dr-c3', l: ['a187'], pg: 'kkk-k', q: 'Uma loja apurou: receita bruta de R$ 300.000; devoluções de vendas de R$ 10.000; ICMS sobre vendas de R$ 50.000; estoque inicial de R$ 40.000; compras líquidas de R$ 130.000; estoque final de R$ 30.000; frete sobre vendas de R$ 8.000. O lucro bruto foi de:',
      alt: ['R$ 92.000;', 'R$ 110.000;', 'R$ 160.000;', 'R$ 100.000;', 'R$ 150.000.'], gab: 3, com: 'Receita líquida: 300.000 − 10.000 − 50.000 = 240.000. CMV: 40.000 + 130.000 − 30.000 = 140.000. Lucro bruto: <b>R$ 100.000</b>.', ex: ['Subtraiu o frete sobre vendas, que é despesa.', 'Esqueceu as devoluções.', 'Esqueceu as devoluções e o ICMS.', '', 'Esqueceu o ICMS sobre vendas.'] },
    { id: 'dr-fgv02', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'dr-c7', l: ['a190', 'a189'], pg: 'k-kkk', q: 'Uma companhia apurou resultado após o IR de R$ 120.000 e tem prejuízos acumulados de R$ 20.000. O estatuto prevê participação de 10% para empregados e de 10% para administradores. O lucro líquido do exercício é de:',
      alt: ['R$ 100.000;', 'R$ 101.000;', 'R$ 97.200;', 'R$ 81.000;', 'R$ 96.000.'], gab: 1, com: 'Base: 100.000. Empregados: 10.000. Sobram 90.000; administradores: 9.000. Lucro líquido: 120.000 − 19.000 = <b>R$ 101.000</b>.', ex: ['Aplicou 10% sobre a mesma base nas duas participações.', '', 'Não descontou o prejuízo da base.', 'Tratou o prejuízo acumulado como linha da DRE.', 'Não descontou o prejuízo e ainda usou a mesma base nas duas participações.'] },
    { id: 'dr-fgv03', b: 'FGV', tipo: 'ME', s: 'com', d: 2, k: 'dr-c1', l: ['p1'], pg: 'kk-kk', q: 'Em dezembro, uma prestadora de serviços: concluiu serviço de R$ 12.000, a receber em fevereiro; recebeu R$ 5.000 por serviço que fará em março; e deve R$ 4.000 de salários de dezembro, a pagar em janeiro. Considerando apenas esses fatos, o resultado de dezembro foi de:',
      alt: ['R$ 5.000;', 'R$ 13.000;', 'R$ 8.000;', 'R$ 12.000;', 'R$ 17.000.'], gab: 2, com: 'Receita ganha: 12.000. Despesa incorrida: 4.000. Resultado: <b>R$ 8.000</b>. Os R$ 5.000 recebidos são <b>passivo</b> até o serviço ser feito.', ex: ['Usou o regime de caixa.', 'Somou o adiantamento como receita.', '', 'Esqueceu os salários de dezembro.', 'Somou o adiantamento e esqueceu os salários.'] },
    { id: 'dr-fcc01', b: 'FCC', tipo: 'ME', s: 'est', d: 1, k: 'dr-c2', l: ['a187'], pg: 'cccc-', q: 'Na demonstração do resultado do exercício, são deduzidos da receita bruta para se chegar à receita líquida',
      alt: ['o custo das mercadorias vendidas e os abatimentos.', 'as despesas com vendas e as devoluções.', 'as despesas financeiras e os impostos sobre vendas.', 'o imposto sobre a renda e os abatimentos.', 'as devoluções, os abatimentos e os impostos sobre vendas.'], gab: 4, com: 'São as deduções do art. 187, I.', ex: ['O custo sai da receita líquida, para formar o lucro bruto.', 'Despesas com vendas vêm depois do lucro bruto.', 'Despesas financeiras vêm depois do lucro bruto.', 'O imposto sobre a renda aparece no fim.', ''] },
    { id: 'dr-fcc02', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'dr-c7', l: ['a187c', 'a190'], pg: 'i-ixi', q: 'De acordo com a Lei nº 6.404/1976, as participações de empregados, administradores e partes beneficiárias são determinadas',
      alt: ['sucessivamente, na ordem inversa: partes beneficiárias, administradores e empregados.', 'sucessivamente e nessa ordem, com base no lucro que restar após a participação anterior.', 'todas sobre a mesma base de cálculo.', 'antes da dedução da provisão para o imposto sobre a renda.', 'sucessivamente, mas começando pelos administradores.'], gab: 1, com: 'É o art. 190: a base <b>diminui</b> a cada participação.', ex: ['A ordem é a do texto legal.', '', 'A base muda a cada passo.', 'O IR é deduzido antes das participações.', 'Empregados vêm antes dos administradores.'] },
    { id: 'dr-fcc03', b: 'FCC', tipo: 'ME', s: 'dra', d: 2, k: 'dr-c9', pg: '-cccc', q: 'É exemplo de item registrado em outros resultados abrangentes',
      alt: ['o ajuste de conversão de demonstrações de operação no exterior.', 'a despesa de depreciação.', 'o ganho na venda de imobilizado.', 'a distribuição de dividendos.', 'a receita de prestação de serviços.'], gab: 0, com: 'O ajuste de conversão altera o patrimônio líquido <b>sem passar</b> pelo resultado do período.', ex: ['', 'É despesa do resultado.', 'Entra no resultado do período.', 'É transação com os sócios.', 'É receita do resultado.'] },
    { id: 'dr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'dr-c10', l: ['p1'], q: 'A comissão devida a vendedores pelas vendas de dezembro, a ser paga em janeiro, é despesa do resultado de dezembro.', gab: 'C', com: 'A despesa acompanha a <b>receita correspondente</b>, ainda que não paga.' },
    { id: 'dr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'est', d: 2, k: 'dr-c6', pg: 'c', q: 'O frete pago pelo vendedor para entregar a mercadoria ao cliente integra o custo das mercadorias vendidas.', gab: 'E', x: ['integra o custo das mercadorias vendidas', 'é classificado como despesa com vendas'], com: '<b>O correto seria:</b> só o frete da <b>compra</b> entra no custo; o da venda é <b>despesa com vendas</b>.' },
    { id: 'dr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'dra', d: 2, k: 'dr-c11', q: 'Os dividendos distribuídos aos sócios não integram a demonstração do resultado abrangente.', gab: 'C', com: 'São transações com os sócios nessa condição, fora do resultado abrangente.' },
    { id: 'dr-ce10', b: 'Cebraspe', tipo: 'CE', s: 'par', d: 2, k: 'dr-c7', l: ['a190'], pg: 'i', q: 'Na apuração do lucro líquido, a participação estatutária dos administradores é calculada antes de deduzida a participação dos empregados.', gab: 'E', x: ['antes de deduzida', 'depois de deduzida'], com: '<b>O correto seria:</b> o cálculo é <b>sucessivo</b>: primeiro os empregados, depois os administradores, sobre o que sobrou.' },
    { id: 'dr-fgv04', b: 'FGV', tipo: 'ME', s: 'est', d: 2, k: 'dr-c4', l: ['a187'], pg: 'kk-kk', q: 'Uma empresa apurou: receita bruta de R$ 800 mil; devoluções de vendas de R$ 30 mil; descontos incondicionais concedidos de R$ 20 mil; descontos por pagamento antecipado de R$ 10 mil; e tributos sobre vendas de R$ 150 mil. A receita líquida é de:',
      alt: ['R$ 580 mil;', 'R$ 590 mil;', 'R$ 600 mil;', 'R$ 620 mil;', 'R$ 750 mil.'], gab: 2, com: '800 − 30 − 20 − 150 = <b>600</b>. O desconto por pagar antes é <b>despesa financeira</b>.', ex: ['Descontou duas vezes os descontos incondicionais.', 'Descontou também o desconto financeiro.', '', 'Esqueceu os descontos incondicionais.', 'Esqueceu os tributos sobre vendas.'] },
    { id: 'dr-fgv05', b: 'FGV', tipo: 'ME', s: 'est', d: 3, k: 'dr-c3', l: ['a187b'], pg: 'kk-kk', q: 'Em R$ mil, uma companhia apresentou: receita líquida de 500; custo das mercadorias vendidas de 300; despesas com vendas de 40; despesas administrativas de 60; despesas financeiras de 25; e receitas financeiras de 10. O resultado antes do imposto de renda, em R$ mil, foi de:',
      alt: ['65;', '75;', '85;', '100;', '110.'], gab: 2, com: 'Lucro bruto: 500 − 300 = 200. Depois: 200 − 40 − 60 − (25 − 10) = <b>85</b>.', ex: ['Subtraiu também as receitas financeiras.', 'Esqueceu as receitas financeiras.', '', 'Esqueceu o resultado financeiro.', 'Somou as receitas financeiras e esqueceu as despesas financeiras.'] },
    { id: 'dr-fgv06', b: 'FGV', tipo: 'ME', s: 'par', d: 3, k: 'dr-c7', l: ['a190'], pg: 'kk-kk', q: 'Uma companhia sem prejuízos acumulados apurou resultado após o IR de R$ 100 mil. Há participação de 10% para debêntures e de 10% para empregados, nessa ordem, com cálculo sucessivo. O lucro líquido é de:',
      alt: ['R$ 19 mil;', 'R$ 80 mil;', 'R$ 81 mil;', 'R$ 90 mil;', 'R$ 91 mil.'], gab: 2, com: 'Debêntures: 10. Sobram 90. Empregados: 10% de 90 = 9. Lucro líquido: 100 − 19 = <b>81</b>.', ex: ['Esse é o total das participações.', 'Calculou as duas sobre a mesma base.', '', 'Deduziu só a participação das debêntures.', 'Deduziu só a participação dos empregados.'] },
    { id: 'dr-fgv07', b: 'FGV', tipo: 'ME', s: 'dra', d: 2, k: 'dr-c9', pg: 'k-kkk', q: 'No ano, uma empresa teve, em R$ mil: lucro líquido de 50; ganho de conversão de operação no exterior, em outros resultados abrangentes, de 8; perda atuarial, também em outros resultados abrangentes, de 3; e aumento de capital pelos sócios de 20. O resultado abrangente total, em R$ mil, foi de:',
      alt: ['50;', '55;', '58;', '61;', '75.'], gab: 1, com: '50 + 8 − 3 = <b>55</b>. O aumento de capital é transação com sócios e fica de fora.', ex: ['Esqueceu os outros resultados abrangentes.', '', 'Esqueceu a perda atuarial.', 'Somou a perda, que devia ser subtraída.', 'Incluiu o aumento de capital.'] },
    { id: 'dr-fcc04', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'dr-c3', l: ['a187'], pg: 'k-kkk', q: 'Em R$ mil, uma empresa apresentou: receita bruta de 400; deduções e tributos sobre vendas de 100; custo das mercadorias vendidas de 180; e despesas administrativas de 50. O lucro bruto, em R$ mil, foi de',
      alt: ['70.', '120.', '170.', '220.', '300.'], gab: 1, com: '400 − 100 − 180 = <b>120</b>. Despesas administrativas vêm <b>depois</b> do lucro bruto.', ex: ['Descontou as despesas administrativas.', '', 'Esqueceu as deduções e descontou as despesas administrativas.', 'Esqueceu as deduções e os tributos.', 'Essa é a receita líquida.'] },
    { id: 'dr-fcc05', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'dr-c1', l: ['p1'], pg: 'cxi-r', q: 'Uma mercadoria foi vendida e entregue em dezembro, para recebimento em fevereiro. Pelo regime de competência, a receita é reconhecida',
      alt: ['em fevereiro, com o recebimento.', 'metade em dezembro e metade em fevereiro.', 'em janeiro, no início do exercício seguinte.', 'em dezembro, com a venda.', 'somente após a confirmação do banco.'], gab: 3, com: 'Vale o período em que a receita é <b>ganha</b>, e não o do recebimento.', ex: ['Esse é o regime de caixa.', 'A venda já foi concluída em dezembro.', 'A receita pertence ao mês em que foi ganha.', '', 'A lei dispensa a realização em moeda.'] },
    { id: 'dr-fcc06', b: 'FCC', tipo: 'ME', s: 'par', d: 2, k: 'dr-c12', l: ['a189'], pg: 'i-iix', q: 'De acordo com a Lei nº 6.404/1976, o prejuízo do exercício será obrigatoriamente absorvido, nesta ordem,',
      alt: ['pela reserva legal, pelas reservas de lucros e pelos lucros acumulados.', 'pelos lucros acumulados, pelas reservas de lucros e pela reserva legal.', 'pelas reservas de lucros, pelos lucros acumulados e pela reserva legal.', 'pelos lucros acumulados, pela reserva legal e pelas reservas de lucros.', 'pelo capital social e pela reserva legal.'], gab: 1, com: 'É o art. 189, parágrafo único. A <b>reserva legal</b> é a última.', ex: ['A ordem está invertida.', '', 'Os lucros acumulados vêm primeiro.', 'A reserva legal é a última.', 'O capital social não está nessa lista.'] },
    { id: 'dr-fcc07', b: 'FCC', tipo: 'ME', s: 'est', d: 2, k: 'dr-c13', l: ['a187c'], pg: 'rrrr-', q: 'A demonstração do resultado do exercício discriminará o lucro ou prejuízo líquido do exercício e o seu montante',
      alt: ['por empregado.', 'por unidade vendida.', 'por estabelecimento.', 'por cliente.', 'por ação do capital social.'], gab: 4, com: 'É o art. 187, VII, da Lei 6.404.', ex: ['A lei não prevê esse dado.', 'A lei não prevê esse dado.', 'A lei não prevê esse dado.', 'A lei não prevê esse dado.', ''] },
    { id: 'dr-fcc08', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'dr-c14', l: ['p1'], pg: 'cc-cr', q: 'Em novembro, uma escola recebeu à vista a mensalidade de um curso que só começará em fevereiro do ano seguinte. No balanço de dezembro, o valor recebido é',
      alt: ['receita do exercício encerrado.', 'reserva de lucros.', 'obrigação, classificada no passivo.', 'redução do ativo.', 'outro resultado abrangente.'], gab: 2, com: 'A receita ainda não foi ganha: a escola <b>deve</b> o serviço.', ex: ['O serviço ainda não foi prestado.', 'Reserva nasce de lucro, e não de adiantamento.', '', 'O caixa aumentou.', 'Adiantamento não é resultado.'] }
  ]
});
})();

/* Central de Estudos — Matemática Financeira › Descontos. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-descontos', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🎟️ O que é desconto', ini: 'você tem um título que vale R$ 1.000 daqui a dois meses, mas quer o dinheiro hoje. O banco paga menos. A diferença é o desconto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nome</th><th>O que é</th></tr></thead><tbody>
      <tr><td><b>Valor nominal (N)</b></td><td>O valor no <b>vencimento</b></td></tr>
      <tr><td><b>Valor atual (A)</b></td><td>O que se recebe <b>hoje</b></td></tr>
      <tr><td><b>Desconto (D)</b></td><td><b>N − A</b></td></tr></tbody></table></div>
      <p><b>A pergunta-chave:</b> a taxa incide sobre qual valor?</p>
      <ul><li>Sobre o <b>nominal</b>: desconto <b>comercial</b>, ou “por fora”.</li><li>Sobre o <b>atual</b>: desconto <b>racional</b>, ou “por dentro”.</li></ul>` },
    { t: '🏦 Comercial simples (por fora)', ini: 'é o mais usado pelos bancos. Aplica-se a taxa sobre o valor escrito no título.', h: `
      <p><b>D = N × taxa × prazo</b></p><p><b>A = N × (1 − taxa × prazo)</b></p>
      <p><b>Exemplo:</b> N = R$ 10.000, 2% ao mês, 3 meses. D = 10.000 × 0,06 = <b>600</b>. A = <b>9.400</b>.</p>
      <p><b>Limite:</b> se taxa × prazo chegar a 100%, o valor atual é <b>zero</b>. Por isso, ele só serve para <b>prazo curto</b>.</p>
      <p><b>Desconto bancário:</b> é o comercial <b>mais as tarifas</b>, em geral cobradas sobre o valor nominal.</p>` },
    { t: '🧠 Racional simples (por dentro)', ini: 'pergunta: quanto eu aplicaria hoje, a juros simples, para chegar ao valor do título?', h: `
      <p><b>A = N ÷ (1 + taxa × prazo)</b></p><p><b>D = A × taxa × prazo</b></p>
      <p><b>Exemplo:</b> N = R$ 11.200, 3% ao mês, 4 meses. A = 11.200 ÷ 1,12 = <b>10.000</b>. D = <b>1.200</b>.</p>
      <p>É o mesmo que <b>juros simples</b> sobre o valor atual.</p>` },
    { t: '⚖️ Comparação e taxa efetiva', ini: 'na mesma taxa, o banco ganha mais no comercial. A taxa que você paga de verdade é maior que a anunciada.', h: `
      <p>Com a mesma taxa e o mesmo prazo:</p>
      <ul><li>desconto <b>comercial > racional</b>;</li><li><b>D comercial = D racional × (1 + taxa × prazo)</b>.</li></ul>
      <p><b>Taxa efetiva do comercial simples, no período:</b> desconto ÷ <b>valor recebido</b>.</p>
      <p><b>Exemplo:</b> título de R$ 100, 5% ao mês, 4 meses. D = 20. Recebe 80. Efetiva: 20 ÷ 80 = <b>25%</b> no período, e não 20%.</p>
      <p><b>Por mês, em juros simples:</b> taxa ÷ (1 − taxa × prazo) = 0,05 ÷ 0,80 = <b>6,25%</b>.</p>` },
    { t: '📈 Descontos compostos', ini: 'a ideia é a mesma, mas a taxa age mês a mês sobre o valor que sobrou.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Tipo</th><th>Valor atual</th><th>N = 12.100, 10%, 2 meses</th></tr></thead><tbody>
      <tr><td><b>Racional</b></td><td>N ÷ (1 + i)<sup>n</sup></td><td>12.100 ÷ 1,21 = <b>10.000</b></td></tr>
      <tr><td><b>Comercial</b></td><td>N × (1 − i)<sup>n</sup></td><td>12.100 × 0,81 = <b>9.801</b></td></tr></tbody></table></div>
      <p>O <b>racional composto</b> é o inverso dos <b>juros compostos</b>.</p>
      <p>Também aqui, na mesma taxa, o <b>comercial</b> desconta mais.</p>` }
  ],
  bizus: ['Nominal é no vencimento; atual é hoje.', 'Por fora: a taxa incide sobre o nominal.', 'Por dentro: a taxa incide sobre o atual.', 'Efetiva: desconto sobre o que você recebeu.', 'Racional divide; comercial multiplica.'],
  jogos: [
    { id: 'dc-j1', tipo: 'liga', t: 'Qual valor?', op: ['Nominal', 'Atual', 'Desconto'], itens: [
      { q: 'O que se paga no vencimento', r: 0, e: 'É o valor escrito no título.' }, { q: 'O que se recebe hoje', r: 1, e: 'É o valor já descontado.' }, { q: 'A diferença entre os dois', r: 2, e: 'N − A.' }] },
    { id: 'dc-j2', tipo: 'separa', t: 'Título de R$ 1.000, 2% ao mês, 5 meses, comercial simples. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O desconto é de R$ 100', r: 0, e: '1.000 × 0,10.' }, { q: 'O valor atual é de R$ 980', r: 1, e: 'É de R$ 900: são 5 meses.' }] },
    { id: 'dc-j3', tipo: 'liga', t: 'A taxa incide sobre qual valor?', op: ['Atual', 'Nominal'], itens: [
      { q: 'Desconto racional', r: 0, e: 'É “por dentro”.' }, { q: 'Desconto comercial', r: 1, e: 'É “por fora”.' }] },
    { id: 'dc-j4', tipo: 'separa', t: 'Mesma taxa e mesmo prazo. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O comercial desconta mais que o racional', r: 0, e: 'Incide sobre um valor maior.' }, { q: 'A taxa efetiva do comercial é menor que a anunciada', r: 1, e: 'É maior: recebe-se menos.' }] },
    { id: 'dc-j5', tipo: 'liga', t: 'Qual desconto composto?', op: ['Racional', 'Comercial'], itens: [
      { q: 'Divide por (1 + i)ⁿ', r: 0, e: 'É o inverso dos juros compostos.' }, { q: 'Multiplica por (1 − i)ⁿ', r: 1, e: 'Tira a taxa mês a mês.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['con', 'Nominal, atual e desconto'], ['com', 'Comercial simples'], ['rac', 'Racional simples'], ['efe', 'Comparação e taxa efetiva'], ['cmp', 'Descontos compostos']],
  tec: [],
  cards: [
    { id: 'dc-c1', f: 'O que é o desconto?', v: 'Valor <b>nominal</b> − valor <b>atual</b>' },
    { id: 'dc-c2', f: 'Desconto comercial simples?', v: 'D = <b>N</b> × taxa × prazo' },
    { id: 'dc-c3', f: 'Desconto racional simples?', v: 'A = N ÷ (1 + taxa × prazo)<br>D = N − A' },
    { id: 'dc-c4', f: 'Mesma taxa: qual desconto é maior?', v: 'O <b>comercial</b>' },
    { id: 'dc-c5', f: 'Do racional para o comercial simples?', v: 'Multiplique por <b>(1 + taxa × prazo)</b>' },
    { id: 'dc-c6', f: 'Taxa efetiva do comercial?', v: 'Desconto ÷ valor <b>recebido</b>' },
    { id: 'dc-c7', f: 'Racional composto?', v: 'A = N <b>÷ (1 + i)ⁿ</b>' },
    { id: 'dc-c8', f: 'Comercial composto?', v: 'A = N <b>× (1 − i)ⁿ</b>' },
    { id: 'dc-c9', f: 'O que é o desconto bancário?', v: 'Desconto comercial + <b>tarifas</b>' }
  ],
  questoes: [
    { id: 'dc-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 1, k: 'dc-c1', q: 'O valor atual de um título descontado antes do vencimento é igual ao seu valor nominal menos o desconto.', gab: 'C', com: 'A = N − D. O <b>nominal</b> é o valor no vencimento.' },
    { id: 'dc-ce02', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 2, k: 'dc-c2', q: 'O desconto comercial simples de um título de R$ 10.000,00, três meses antes do vencimento, à taxa de 2% ao mês, é de R$ 600,00.', gab: 'C', com: '10.000 × 0,02 × 3 = <b>600</b>.' },
    { id: 'dc-ce03', b: 'Cebraspe', tipo: 'CE', s: 'com', d: 3, k: 'dc-c2', pg: 'k', q: 'No desconto comercial simples, um título descontado 20 meses antes do vencimento, à taxa de 5% ao mês, tem valor atual igual à metade do valor nominal.', gab: 'E', x: ['à metade do valor nominal', 'a zero'], com: '<b>O correto seria:</b> 5% × 20 = 100%. O desconto consome <b>todo</b> o valor do título.' },
    { id: 'dc-ce04', b: 'Cebraspe', tipo: 'CE', s: 'rac', d: 2, k: 'dc-c3', pg: 'c', q: 'Um título de R$ 11.200,00 foi descontado quatro meses antes do vencimento, a 3% ao mês, pelo desconto racional simples. O desconto foi de R$ 1.344,00.', gab: 'E', x: ['R$ 1.344,00', 'R$ 1.200,00'], com: '<b>O correto seria:</b> A = 11.200 ÷ 1,12 = 10.000, e D = <b>1.200</b>. O valor de 1.344 é o do desconto <b>comercial</b>.' },
    { id: 'dc-ce05', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 2, k: 'dc-c4', pg: 'i', q: 'Com a mesma taxa e o mesmo prazo, o desconto racional simples é maior do que o comercial simples.', gab: 'E', x: ['maior', 'menor'], com: '<b>O correto seria:</b> o racional incide sobre o valor <b>atual</b>, que é menor. Por isso, o desconto é <b>menor</b>.' },
    { id: 'dc-ce06', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'dc-c6', q: 'Um título descontado quatro meses antes do vencimento, pelo desconto comercial simples, a 5% ao mês, gera taxa efetiva de 25% no período.', gab: 'C', com: 'De cada 100, descontam-se 20 e recebem-se 80: 20 ÷ 80 = <b>25%</b>.' },
    { id: 'dc-ce07', b: 'Cebraspe', tipo: 'CE', s: 'efe', d: 3, k: 'dc-c5', q: 'Se o desconto racional simples de um título, cinco meses antes do vencimento, a 4% ao mês, é de R$ 500,00, o desconto comercial simples, nas mesmas condições, é de R$ 600,00.', gab: 'C', com: '500 × (1 + 0,04 × 5) = 500 × 1,20 = <b>600</b>.' },
    { id: 'dc-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 2, k: 'dc-c7', q: 'No desconto racional composto, o valor atual é o capital que, aplicado a juros compostos pela mesma taxa e pelo mesmo prazo, produz o valor nominal.', gab: 'C', com: 'É o <b>inverso</b> dos juros compostos: A = N ÷ (1 + i)ⁿ.' },
    { id: 'dc-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cmp', d: 3, k: 'dc-c8', pg: 'c', q: 'O valor atual de um título de R$ 10.000,00, dois meses antes do vencimento, pelo desconto comercial composto, a 10% ao mês, é de R$ 8.264,46.', gab: 'E', x: ['R$ 8.264,46', 'R$ 8.100,00'], com: '<b>O correto seria:</b> 10.000 × 0,90 × 0,90 = <b>8.100</b>. O valor de 8.264,46 é o do desconto <b>racional</b> composto.' },
    { id: 'dc-fgv01', b: 'FGV', tipo: 'ME', s: 'com', d: 2, k: 'dc-c2', pg: 'c-ckk', q: 'Uma empresa descontou uma duplicata de R$ 24.000,00 quatro meses antes do vencimento. O banco usou o desconto comercial simples, a 2,5% ao mês. O valor recebido pela empresa foi de:',
      alt: ['R$ 2.400,00;', 'R$ 21.600,00;', 'R$ 21.818,18;', 'R$ 23.400,00;', 'R$ 26.400,00.'], gab: 1, com: '24.000 × 0,10 = 2.400 de desconto. 24.000 − 2.400 = <b>21.600</b>.', ex: ['É o desconto, e não o valor recebido.', '', 'É o valor pelo desconto racional.', 'Descontou só um mês.', 'Somou o desconto, em vez de subtrair.'] },
    { id: 'dc-fgv02', b: 'FGV', tipo: 'ME', s: 'efe', d: 3, k: 'dc-c6', pg: 'kck-k', q: 'Um banco anuncia desconto comercial simples de 4% ao mês. Um cliente desconta um título cinco meses antes do vencimento. A taxa efetiva mensal, em juros simples, é de:',
      alt: ['3,3%;', '4%;', '4,8%;', '5%;', '25%.'], gab: 3, com: '0,04 ÷ (1 − 0,20) = 0,04 ÷ 0,80 = <b>5%</b>.', ex: ['Dividiu por 1,20.', 'É a taxa anunciada, que incide sobre o nominal.', 'Multiplicou por 1,20, em vez de dividir por 0,80.', '', 'É a taxa efetiva dos cinco meses.'] },
    { id: 'dc-fgv03', b: 'FGV', tipo: 'ME', s: 'rac', d: 2, k: 'dc-c3', pg: 'k-ckc', q: 'Um título de R$ 9.200,00 é descontado cinco meses antes do vencimento, pelo desconto racional simples, a 3% ao mês. O valor do desconto é de:',
      alt: ['R$ 276,00;', 'R$ 1.200,00;', 'R$ 1.380,00;', 'R$ 1.587,00;', 'R$ 8.000,00.'], gab: 1, com: 'A = 9.200 ÷ 1,15 = 8.000. D = 9.200 − 8.000 = <b>1.200</b>.', ex: ['É 3% de 9.200, de um mês só.', '', 'É o desconto comercial: 9.200 × 0,15.', 'Multiplicou o desconto comercial por 1,15.', 'É o valor atual, e não o desconto.'] },
    { id: 'dc-fgv04', b: 'FGV', tipo: 'ME', s: 'com', d: 3, k: 'dc-c9', pg: '-kkck', q: 'Um comerciante descontou, três meses antes do vencimento, um título de R$ 50.000,00. O banco cobrou desconto comercial simples de 2% ao mês e tarifa de 1% sobre o valor nominal. O comerciante recebeu:',
      alt: ['R$ 46.500,00;', 'R$ 46.530,00;', 'R$ 47.000,00;', 'R$ 47.169,81;', 'R$ 49.500,00.'], gab: 0, com: 'Desconto: 3.000. Tarifa: 500. 50.000 − 3.500 = <b>46.500</b>.', ex: ['', 'Calculou a tarifa sobre R$ 47.000,00.', 'Esqueceu a tarifa.', 'Usou o desconto racional, sem a tarifa.', 'Descontou só a tarifa.'] },
    { id: 'dc-fgv05', b: 'FGV', tipo: 'ME', s: 'cmp', d: 2, k: 'dc-c7', pg: 'cc-cc', q: 'Um título de R$ 12.100,00 vence em dois meses. Pelo desconto racional composto, a 10% ao mês, seu valor atual é de:',
      alt: ['R$ 9.680,00;', 'R$ 9.801,00;', 'R$ 10.000,00;', 'R$ 10.083,33;', 'R$ 11.000,00.'], gab: 2, com: '12.100 ÷ 1,21 = <b>10.000</b>.', ex: ['É o comercial simples: 12.100 × 0,80.', 'É o comercial composto: 12.100 × 0,81.', '', 'É o racional simples: 12.100 ÷ 1,20.', 'Descontou só um mês.'] },
    { id: 'dc-fgv06', b: 'FGV', tipo: 'ME', s: 'efe', d: 3, k: 'dc-c5', pg: 'kc-kk', q: 'Com a mesma taxa e o mesmo prazo, o desconto comercial simples de um título é de R$ 1.200,00, e o racional simples, de R$ 1.000,00. O valor nominal do título é de:',
      alt: ['R$ 4.800,00;', 'R$ 5.000,00;', 'R$ 6.000,00;', 'R$ 7.200,00;', 'R$ 12.000,00.'], gab: 2, com: '1.200 ÷ 1.000 = 1,20: taxa × prazo = <b>20%</b>. O comercial é 20% do nominal: 1.200 ÷ 0,20 = <b>6.000</b>.', ex: ['É o valor atual pelo desconto comercial.', 'É o valor atual pelo desconto racional.', '', 'Somou o desconto comercial ao valor nominal.', 'Usou taxa × prazo de 10%.'] },
    { id: 'dc-fgv07', b: 'FGV', tipo: 'ME', s: 'efe', d: 2, k: 'dc-c4', pg: '-kkkk', q: 'Um título de R$ 22.000,00 vence em cinco meses. A taxa é de 2% ao mês. A diferença entre o desconto comercial simples e o racional simples é de:',
      alt: ['R$ 200,00;', 'R$ 220,00;', 'R$ 2.000,00;', 'R$ 2.200,00;', 'R$ 4.200,00.'], gab: 0, com: 'Comercial: 22.000 × 0,10 = 2.200. Racional: 22.000 − 22.000 ÷ 1,10 = 2.000. Diferença: <b>200</b>.', ex: ['', 'É 10% do desconto comercial.', 'É o desconto racional.', 'É o desconto comercial.', 'Somou os dois descontos.'] },
    { id: 'dc-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'dc-c1', pg: '-cccc', q: 'A diferença entre o valor de um título no vencimento e o valor pago por ele em data anterior denomina-se',
      alt: ['desconto.', 'valor atual.', 'valor nominal.', 'montante.', 'amortização.'], gab: 0, com: 'D = N − A.', ex: ['', 'É o valor na data da antecipação.', 'É o valor no vencimento.', 'É a soma do capital com os juros.', 'É a parte da prestação que reduz a dívida.'] },
    { id: 'dc-fcc02', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'dc-c2', pg: 'k-kkk', q: 'O desconto comercial simples de um título de R$ 15.000,00, a 3% ao mês, foi de R$ 1.800,00. A antecipação foi de',
      alt: ['3 meses.', '4 meses.', '5 meses.', '6 meses.', '12 meses.'], gab: 1, com: '1.800 ÷ 15.000 = 12%. 12% ÷ 3% = <b>4</b>.', ex: ['O desconto seria de R$ 1.350,00.', '', 'O desconto seria de R$ 2.250,00.', 'O desconto seria de R$ 2.700,00.', 'O número 12 é o percentual total de desconto.'] },
    { id: 'dc-fcc03', b: 'FCC', tipo: 'ME', s: 'com', d: 2, k: 'dc-c2', pg: 'k-ckk', q: 'Um título de R$ 20.000,00 foi descontado quatro meses antes do vencimento por R$ 18.400,00, pelo desconto comercial simples. A taxa mensal de desconto foi de',
      alt: ['1,6%.', '2%.', '2,17%.', '4%.', '8%.'], gab: 1, com: 'D = 1.600. 1.600 ÷ 20.000 = 8%. 8% ÷ 4 = <b>2%</b>.', ex: ['Confundiu a taxa com o valor de R$ 1.600,00.', '', 'Dividiu o desconto pelo valor recebido.', 'Dividiu os 8% por 2.', 'É a taxa dos quatro meses.'] },
    { id: 'dc-fcc04', b: 'FCC', tipo: 'ME', s: 'rac', d: 2, k: 'dc-c3', pg: 'cxx-x', q: 'O desconto racional simples equivale',
      alt: ['aos juros simples calculados sobre o valor nominal.', 'aos juros compostos calculados sobre o valor atual.', 'à soma do valor nominal com o valor atual.', 'aos juros simples calculados sobre o valor atual.', 'à metade do desconto comercial.'], gab: 3, com: 'Por isso ele é chamado de desconto “<b>por dentro</b>”.', ex: ['Essa é a base do desconto comercial.', 'No simples, não há capitalização.', 'O desconto é a diferença entre eles.', '', 'Não há essa relação fixa.'] },
    { id: 'dc-fcc05', b: 'FCC', tipo: 'ME', s: 'rac', d: 3, k: 'dc-c3', pg: 'kkc-k', q: 'Um título foi descontado três meses antes do vencimento, a 2% ao mês, pelo desconto racional simples. O desconto foi de R$ 900,00. O valor nominal do título é de',
      alt: ['R$ 14.100,00.', 'R$ 14.150,94.', 'R$ 15.000,00.', 'R$ 15.900,00.', 'R$ 16.854,00.'], gab: 3, com: 'D = A × 0,06: A = 900 ÷ 0,06 = 15.000. N = 15.000 + 900 = <b>15.900</b>.', ex: ['Subtraiu o desconto do valor atual.', 'Dividiu 15.000 por 1,06.', 'É o valor atual.', '', 'Multiplicou 15.900 por 1,06.'] },
    { id: 'dc-fcc06', b: 'FCC', tipo: 'ME', s: 'efe', d: 3, k: 'dc-c6', pg: 'kkc-k', q: 'Um título foi descontado dois meses antes do vencimento, a 10% ao mês, pelo desconto comercial simples. A taxa efetiva da operação, no período de dois meses, foi de',
      alt: ['10%.', '12,5%.', '20%.', '25%.', '80%.'], gab: 3, com: 'De cada 100, descontam-se 20 e recebem-se 80: 20 ÷ 80 = <b>25%</b>.', ex: ['É a taxa mensal anunciada.', 'É a taxa efetiva por mês, em juros simples.', 'É a taxa sobre o valor nominal.', '', 'É a parte recebida do valor nominal.'] },
    { id: 'dc-fcc07', b: 'FCC', tipo: 'ME', s: 'cmp', d: 2, k: 'dc-c8', pg: 'c-cck', q: 'Pelo desconto comercial composto, a 5% ao mês, um título de R$ 20.000,00, dois meses antes do vencimento, tem valor atual de',
      alt: ['R$ 18.000,00.', 'R$ 18.050,00.', 'R$ 18.140,59.', 'R$ 18.181,82.', 'R$ 19.000,00.'], gab: 1, com: '20.000 × 0,95 × 0,95 = 20.000 × 0,9025 = <b>18.050</b>.', ex: ['É o comercial simples.', '', 'É o racional composto.', 'É o racional simples.', 'Descontou só um mês.'] },
    { id: 'dc-fcc08', b: 'FCC', tipo: 'ME', s: 'cmp', d: 2, k: 'dc-c7', pg: 'kc-ck', q: 'Um título de R$ 13.310,00 foi descontado três meses antes do vencimento, pelo desconto racional composto, a 10% ao mês. O valor do desconto foi de',
      alt: ['R$ 1.331,00.', 'R$ 3.071,54.', 'R$ 3.310,00.', 'R$ 3.993,00.', 'R$ 10.000,00.'], gab: 2, com: 'A = 13.310 ÷ 1,331 = 10.000. D = <b>3.310</b>.', ex: ['É 10% do valor nominal.', 'É o racional simples.', '', 'É o comercial simples: 30% de 13.310.', 'É o valor atual, e não o desconto.'] }
  ]
});

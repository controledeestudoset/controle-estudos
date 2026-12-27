/* Central de Estudos — Contabilidade de Custos › Custo, volume e lucro. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'cc-cvl', revisado: '2026-12-26',
  fontes: 'Conceitos consagrados da contabilidade de custos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧮 Margem de contribuição', ini: 'é o que sobra de cada venda depois de pagar o que ela mesma gastou. Vendeu o bolo por 50 e gastou 30 em ingredientes? Sobram 20 para pagar o aluguel e, depois, dar lucro.', h: `
      <p><b>MC unitária = preço de venda − custos e despesas variáveis por unidade</b></p>
      <p><b>Exemplo que usaremos em tudo:</b> preço <b>R$ 50</b>, variáveis <b>R$ 30</b>, fixos <b>R$ 40.000</b> por mês.</p>
      <ul><li>MC unitária: 50 − 30 = <b>R$ 20</b>.</li><li>Índice de MC: 20 ÷ 50 = <b>40%</b>.</li></ul>
      <p><b>Cuidado:</b> entram também as <b>despesas</b> variáveis, como comissão. Os <b>fixos</b> ficam fora.</p>` },
    { t: '⚖️ Ponto de equilíbrio contábil', ini: 'é a quantidade que a empresa precisa vender para não ter lucro nem prejuízo. A partir dela, cada venda já dá lucro.', h: `
      <p><b>PE em unidades = fixos ÷ MC unitária</b></p>
      <p>40.000 ÷ 20 = <b>2.000 unidades</b>.</p>
      <p><b>PE em valor = fixos ÷ índice de MC</b></p>
      <p>40.000 ÷ 0,40 = <b>R$ 100.000</b>. Confere: 2.000 × 50.</p>
      <p>No ponto de equilíbrio contábil, o resultado é <b>zero</b> e a MC total é <b>igual aos fixos</b>.</p>` },
    { t: '🎚️ Econômico e financeiro', ini: 'são duas variações da mesma conta. Uma inclui o lucro que você quer ter. A outra tira o que não sai do caixa, como a depreciação.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Ponto</th><th>Em cima da MC unitária</th><th>No exemplo</th></tr></thead><tbody>
      <tr><td><b>Contábil</b></td><td>Fixos</td><td>40.000 ÷ 20 = <b>2.000</b></td></tr>
      <tr><td><b>Econômico</b></td><td>Fixos <b>+ lucro desejado</b></td><td>(40.000 + 10.000) ÷ 20 = <b>2.500</b></td></tr>
      <tr><td><b>Financeiro</b></td><td>Fixos <b>− gastos que não saem do caixa</b></td><td>(40.000 − 8.000) ÷ 20 = <b>1.600</b></td></tr></tbody></table></div>
      <p>No exemplo, o lucro desejado é R$ 10.000 e a depreciação é R$ 8.000.</p>
      <p><b>Atenção:</b> se a questão trouxer parcela de <b>dívida a pagar</b> no período, ela <b>soma</b> no financeiro.</p>` },
    { t: '🛟 Margem de segurança', ini: 'mostra quanto as vendas podem cair antes de a empresa começar a ter prejuízo. Quanto maior, mais tranquila a situação.', h: `
      <p><b>Margem de segurança = vendas atuais − vendas no ponto de equilíbrio</b></p>
      <p>Vendendo <b>2.500</b> unidades: 2.500 − 2.000 = <b>500 unidades</b>.</p>
      <p>Em percentual: 500 ÷ 2.500 = <b>20%</b>. As vendas podem cair 20% sem prejuízo.</p>
      <p><b>Divida pelas vendas atuais</b>, e não pelo ponto de equilíbrio.</p>` },
    { t: '🚀 Alavancagem operacional', ini: 'quando há muitos gastos fixos, um pequeno aumento nas vendas faz o lucro crescer bem mais. Mas a queda também é maior.', h: `
      <p><b>Grau de alavancagem operacional (GAO) = MC total ÷ lucro operacional</b></p>
      <p>Com 2.500 unidades: MC total 50.000; lucro 50.000 − 40.000 = 10.000. GAO = <b>5</b>.</p>
      <p><b>Leitura:</b> se as vendas subirem <b>10%</b>, o lucro sobe <b>50%</b> (10% × 5).</p>
      <p><b>Relação útil:</b> GAO = 1 ÷ margem de segurança em percentual. Aqui, 1 ÷ 0,20 = 5.</p>` }
  ],
  bizus: ['MC é o que sobra para pagar os fixos.', 'Fixo em cima, margem embaixo.', 'Econômico soma o lucro; financeiro tira a depreciação.', 'Segurança: quanto posso cair, sobre o que vendo hoje.', 'Perto do equilíbrio, a alavancagem dispara.'],
  jogos: [
    { id: 'cv-j1', tipo: 'liga', t: 'Qual é a MC unitária?', op: ['R$ 15', 'R$ 20', 'R$ 25'], itens: [
      { q: 'Preço 50, custo variável 25, comissão 5', r: 1, e: '50 − 25 − 5.' }, { q: 'Preço 40, variáveis 25, fixo unitário 10', r: 0, e: '40 − 25. O fixo fica fora.' }, { q: 'Preço 100, variáveis 75', r: 2, e: '100 − 75.' }] },
    { id: 'cv-j2', tipo: 'liga', t: 'Qual é o ponto de equilíbrio?', op: ['500', '1.000', '2.000'], itens: [
      { q: 'Fixos 10.000 e MC 20', r: 0, e: '10.000 ÷ 20.' }, { q: 'Fixos 30.000 e MC 15', r: 2, e: '30.000 ÷ 15.' }, { q: 'Fixos 12.000, preço 30 e variáveis 18', r: 1, e: '12.000 ÷ 12.' }] },
    { id: 'cv-j3', tipo: 'liga', t: 'Qual ponto de equilíbrio?', op: ['Contábil', 'Econômico', 'Financeiro'], itens: [
      { q: 'Inclui o lucro desejado', r: 1, e: 'Soma o lucro aos fixos.' }, { q: 'Exclui a depreciação', r: 2, e: 'Ela não sai do caixa.' }, { q: 'Resultado contábil igual a zero', r: 0, e: 'Cobre só os fixos.' }] },
    { id: 'cv-j4', tipo: 'liga', t: 'Qual é a margem de segurança?', op: ['10%', '20%', '25%'], itens: [
      { q: 'Vende 1.000 e o PE é 800', r: 1, e: '200 ÷ 1.000.' }, { q: 'Vende 400 e o PE é 300', r: 2, e: '100 ÷ 400.' }, { q: 'Vende 2.000 e o PE é 1.800', r: 0, e: '200 ÷ 2.000.' }] },
    { id: 'cv-j5', tipo: 'liga', t: 'Quanto o lucro sobe se as vendas subirem 10%?', op: ['20%', '40%', '50%'], itens: [
      { q: 'GAO igual a 2', r: 0, e: '10% × 2.' }, { q: 'MC total 80 e lucro 20', r: 1, e: 'GAO 4.' }, { q: 'Margem de segurança de 20%', r: 2, e: 'GAO = 1 ÷ 0,20 = 5.' }] }
  ],
  lei: [],
  subs: [['mc', 'Margem de contribuição'], ['pe', 'Ponto de equilíbrio'], ['ms', 'Segurança e alavancagem']],
  tec: [],
  cards: [
    { id: 'cv-c1', f: 'Margem de contribuição unitária?', v: 'Preço − <b>custos e despesas variáveis</b>' },
    { id: 'cv-c2', f: 'Ponto de equilíbrio contábil em unidades?', v: '<b>Fixos ÷ MC unitária</b>' },
    { id: 'cv-c3', f: 'Ponto de equilíbrio econômico?', v: '<b>(Fixos + lucro desejado)</b> ÷ MC unitária' },
    { id: 'cv-c4', f: 'Ponto de equilíbrio financeiro?', v: '<b>(Fixos − depreciação)</b> ÷ MC unitária' },
    { id: 'cv-c5', f: 'Margem de segurança em percentual?', v: '(Vendas − PE) ÷ <b>vendas</b>' },
    { id: 'cv-c6', f: 'Grau de alavancagem operacional?', v: '<b>MC total ÷ lucro operacional</b>' },
    { id: 'cv-c7', f: 'O que a GAO igual a 5 significa?', v: 'Vendas +10% → lucro <b>+50%</b>.' },
    { id: 'cv-c8', f: 'Ponto de equilíbrio em valor?', v: 'Fixos ÷ <b>índice de MC</b>' }
  ],
  questoes: [
    { id: 'cv-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mc', d: 1, k: 'cv-c1', pg: 'x', q: 'A margem de contribuição unitária é obtida pela diferença entre o preço de venda e a soma dos custos fixos e variáveis por unidade.', gab: 'E', x: ['a soma dos custos fixos e variáveis por unidade', 'a soma dos custos e despesas variáveis por unidade'], com: '<b>O correto seria:</b> só entram os gastos <b>variáveis</b>, e entram também as <b>despesas</b> variáveis.' },
    { id: 'cv-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pe', d: 1, k: 'cv-c2', q: 'No ponto de equilíbrio contábil, a margem de contribuição total é igual ao total de custos e despesas fixos.', gab: 'C', com: 'A margem cobre exatamente os fixos, e o resultado é <b>zero</b>.' },
    { id: 'cv-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pe', d: 2, k: 'cv-c2', q: 'Se o preço de venda é R$ 80, os gastos variáveis unitários são R$ 50 e os fixos somam R$ 60.000, o ponto de equilíbrio contábil é de 2.000 unidades.', gab: 'C', com: 'MC = 80 − 50 = 30. PE = 60.000 ÷ 30 = <b>2.000</b>.' },
    { id: 'cv-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pe', d: 2, k: 'cv-c4', pg: 'i', q: 'Se a depreciação for o único gasto fixo que não representa saída de caixa e não houver dívidas a pagar, o ponto de equilíbrio financeiro será maior que o contábil.', gab: 'E', x: ['maior que o contábil', 'menor que o contábil'], com: '<b>O correto seria:</b> <b>menor</b>. Tirando a depreciação, há menos fixos a cobrir.' },
    { id: 'cv-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ms', d: 1, k: 'cv-c5', q: 'A empresa que vende 5.000 unidades e tem ponto de equilíbrio de 4.000 unidades possui margem de segurança de 20%.', gab: 'C', com: '(5.000 − 4.000) ÷ 5.000 = <b>20%</b>.' },
    { id: 'cv-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ms', d: 3, k: 'cv-c7', pg: 'k', q: 'Mantidos o preço, os gastos variáveis unitários e os fixos, uma empresa com grau de alavancagem operacional igual a 4 terá aumento de 8% no lucro se o volume vendido crescer 2%, e de 14% se o volume crescer 3%.', gab: 'E', x: ['14%', '12%'], com: '<b>O correto seria:</b> <b>12%</b>. Multiplica-se a variação do volume pelo grau: 3% × 4 = 12%. A primeira parte está certa: 2% × 4 = 8%.' },
    { id: 'cv-fgv01', b: 'FGV', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c3', pg: 'kk-kk', q: 'Uma empresa vende seu produto por R$ 120. O custo variável é de R$ 70 e a comissão é de R$ 10 por unidade. Os gastos fixos mensais são de R$ 60.000, e os sócios desejam lucro de R$ 20.000 por mês. A quantidade a vender é de:',
      alt: ['1.500 unidades;', '1.600 unidades;', '2.000 unidades;', '1.000 unidades;', '8.000 unidades.'], gab: 2, com: 'MC = 120 − 70 − 10 = <b>40</b>. (60.000 + 20.000) ÷ 40 = <b>2.000</b>.', ex: ['Esquece o lucro desejado.', 'Esquece a comissão: usa MC de 50.', '', 'Subtrai o lucro em vez de somar.', 'Divide pela comissão, e não pela margem.'] },
    { id: 'cv-fgv02', b: 'FGV', tipo: 'ME', s: 'ms', d: 3, k: 'cv-c6', pg: 'k-kkk', q: 'Uma empresa vende 4.000 unidades por mês, a R$ 25 cada, com gastos variáveis unitários de R$ 15 e fixos mensais de R$ 30.000. Se o volume de vendas aumentar 5%, mantidas as demais condições, o lucro aumentará:',
      alt: ['5%;', '20%;', '25%;', '4%;', '50%.'], gab: 1, com: 'MC total = 4.000 × 10 = 40.000. Lucro = 10.000. GAO = 4. Logo, 5% × 4 = <b>20%</b>. Confere: 4.200 × 10 − 30.000 = 12.000.', ex: ['O lucro não varia na mesma proporção das vendas.', '', 'Usa grau 5.', 'É o grau de alavancagem, e não o percentual.', 'Usa grau 10.'] },
    { id: 'cv-fgv03', b: 'FGV', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c2', pg: 'iix-x', q: 'Uma empresa conseguiu reduzir o custo variável unitário, mantendo o preço de venda e os gastos fixos. Em consequência:',
      alt: ['a margem de contribuição unitária diminuiu;', 'o ponto de equilíbrio contábil aumentou;', 'o ponto de equilíbrio contábil não mudou;', 'a margem de contribuição unitária aumentou e o ponto de equilíbrio diminuiu;', 'só o ponto de equilíbrio financeiro diminuiu.'], gab: 3, com: 'Menor custo variável, <b>maior</b> margem. Com margem maior no divisor, o ponto de equilíbrio <b>cai</b>.', ex: ['Ela aumenta.', 'Ele diminui.', 'Muda, porque a margem mudou.', '', 'O contábil e o econômico também diminuem.'] },
    { id: 'cv-fcc01', b: 'FCC', tipo: 'ME', s: 'mc', d: 1, k: 'cv-c1', pg: 'kkkk-', q: 'O produto é vendido por R$ 200, com custo variável de R$ 110, despesa variável de R$ 20 e custo fixo unitário de R$ 30. A margem de contribuição unitária é de',
      alt: ['R$ 40.', 'R$ 60.', 'R$ 90.', 'R$ 170.', 'R$ 70.'], gab: 4, com: '200 − 110 − 20 = <b>R$ 70</b>. O fixo não entra.', ex: ['Deduz também o custo fixo.', 'Troca a despesa variável pelo custo fixo.', 'Esquece a despesa variável.', 'Deduz só o custo fixo.', ''] },
    { id: 'cv-fcc02', b: 'FCC', tipo: 'ME', s: 'pe', d: 1, k: 'cv-c8', pg: '-kkkk', q: 'Com gastos fixos de R$ 90.000 e índice de margem de contribuição de 30%, a receita no ponto de equilíbrio contábil é de',
      alt: ['R$ 300.000.', 'R$ 27.000.', 'R$ 117.000.', 'R$ 128.571.', 'R$ 270.000.'], gab: 0, com: '90.000 ÷ 0,30 = <b>R$ 300.000</b>.', ex: ['', 'Multiplica em vez de dividir.', 'Soma 30% aos fixos.', 'Divide por 70%, o índice dos variáveis.', 'Multiplica os fixos por 3.'] },
    { id: 'cv-fcc03', b: 'FCC', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c4', pg: 'kk-kk', q: 'Uma empresa tem gastos fixos de R$ 50.000, dos quais R$ 10.000 são de depreciação, e margem de contribuição unitária de R$ 25. Sem dívidas a pagar no período, o ponto de equilíbrio financeiro é, em unidades,',
      alt: ['2.000.', '2.400.', '1.600.', '400.', '1.250.'], gab: 2, com: '(50.000 − 10.000) ÷ 25 = <b>1.600</b>.', ex: ['É o ponto de equilíbrio contábil.', 'Soma a depreciação em vez de subtrair.', '', 'Usa só a depreciação.', 'Divide os fixos por 40, que não é a margem do enunciado.'] },
    { id: 'cv-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pe', d: 2, k: 'cv-c2', pg: 'i', q: 'Mantidas as demais condições, o aumento dos gastos fixos reduz o ponto de equilíbrio contábil.', gab: 'E', x: ['reduz', 'eleva'], com: '<b>O correto seria:</b> <b>eleva</b>. Com mais fixos a cobrir, é preciso vender mais.' },
    { id: 'cv-ce08', b: 'Cebraspe', tipo: 'CE', s: 'ms', d: 2, k: 'cv-c6', q: 'A empresa com margem de contribuição total de R$ 90 mil e lucro operacional de R$ 30 mil tem grau de alavancagem operacional igual a 3.', gab: 'C', com: '90 ÷ 30 = <b>3</b>.' },
    { id: 'cv-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pe', d: 2, k: 'cv-c8', pg: 'k', q: 'Com gastos fixos de R$ 84 mil e índice de margem de contribuição de 35%, a receita no ponto de equilíbrio contábil é de R$ 29,4 mil.', gab: 'E', x: ['R$ 29,4 mil', 'R$ 240 mil'], com: '<b>O correto seria:</b> 84 ÷ 0,35 = <b>R$ 240 mil</b>. O item multiplicou, quando deveria dividir.' },
    { id: 'cv-fgv04', b: 'FGV', tipo: 'ME', s: 'mc', d: 2, k: 'cv-c1', pg: 'c-kkk', q: 'Um produto é vendido por R$ 150. Por unidade, há R$ 45 de material, R$ 10 de energia variável, comissão de 10% do preço e R$ 20 de aluguel rateado. A margem de contribuição unitária é de:',
      alt: ['R$ 60;', 'R$ 80;', 'R$ 90;', 'R$ 95;', 'R$ 105.'], gab: 1, com: '150 − 45 − 10 − 15 = <b>80</b>. O aluguel é fixo e fica fora.', ex: ['Desconta o aluguel, que é fixo.', '', 'Esquece a energia.', 'Esquece a comissão.', 'Desconta só o material.'] },
    { id: 'cv-fgv05', b: 'FGV', tipo: 'ME', s: 'pe', d: 3, k: 'cv-c2', pg: 'kkk-k', q: 'Uma empresa tem gastos fixos de R$ 48.000 por mês e ponto de equilíbrio contábil de 800 unidades. No mês em que vende 1.000 unidades, seu lucro é de:',
      alt: ['R$ 108.000;', 'R$ 60.000;', 'R$ 48.000;', 'R$ 12.000;', 'R$ 9.600.'], gab: 3, com: 'Margem unitária: 48.000 ÷ 800 = 60. Lucro: 200 unidades acima do equilíbrio × 60 = <b>12.000</b>.', ex: ['Soma os gastos fixos à margem total.', 'É a margem de contribuição total.', 'É o valor dos gastos fixos.', '', 'Divide os fixos por 1.000, e não por 800, para achar a margem.'] },
    { id: 'cv-fgv06', b: 'FGV', tipo: 'ME', s: 'ms', d: 2, k: 'cv-c5', pg: '-kkkk', q: 'A receita mensal de uma empresa é de R$ 500 mil, e a receita no ponto de equilíbrio, de R$ 350 mil. Antes de ter prejuízo, a empresa suporta queda nas vendas de até:',
      alt: ['30%;', '42,9%;', '70%;', '142,9%;', '150%.'], gab: 0, com: '(500 − 350) ÷ 500 = <b>30%</b>.', ex: ['', 'Divide pela receita de equilíbrio.', 'É a relação entre a receita de equilíbrio e a atual.', 'É a relação entre a receita atual e a de equilíbrio.', 'Lê os R$ 150 mil de folga como percentual.'] },
    { id: 'cv-fgv07', b: 'FGV', tipo: 'ME', s: 'pe', d: 3, k: 'cv-c4', pg: 'kckk-', q: 'Uma empresa tem gastos fixos mensais de R$ 100.000, dos quais R$ 15.000 são de depreciação. No mês, precisa pagar ainda parcela de R$ 5.000 de uma dívida. A margem de contribuição unitária é de R$ 30. O ponto de equilíbrio financeiro, em unidades, é de:',
      alt: ['4.000;', 'cerca de 3.333;', '3.500;', 'cerca de 2.833;', '3.000.'], gab: 4, com: '(100.000 − 15.000 + 5.000) ÷ 30 = 90.000 ÷ 30 = <b>3.000</b>.', ex: ['Soma a depreciação, em vez de subtrair.', 'É o ponto de equilíbrio contábil.', 'Soma a dívida, mas não tira a depreciação.', 'Tira a depreciação, mas esquece a dívida.', ''] },
    { id: 'cv-fcc04', b: 'FCC', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c2', pg: '-kkkc', q: 'Um produto é vendido por R$ 90 e tem gastos variáveis unitários de R$ 54. Os gastos fixos são de R$ 72.000. O ponto de equilíbrio contábil, em unidades, é de',
      alt: ['2.000.', '1.333.', '800.', '500.', '36.'], gab: 0, com: '72.000 ÷ (90 − 54) = 72.000 ÷ 36 = <b>2.000</b>.', ex: ['', 'Divide pelos gastos variáveis unitários.', 'Divide pelo preço.', 'Divide pela soma do preço com os gastos variáveis.', 'É a margem de contribuição unitária.'] },
    { id: 'cv-fcc05', b: 'FCC', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c3', pg: 'kkc-k', q: 'Os gastos fixos são de R$ 45.000, o lucro desejado, de R$ 15.000 e a margem de contribuição unitária, de R$ 20. O ponto de equilíbrio econômico, em unidades, é de',
      alt: ['750.', '1.500.', '2.250.', '3.000.', '60.000.'], gab: 3, com: '(45.000 + 15.000) ÷ 20 = <b>3.000</b>.', ex: ['Divide só o lucro desejado.', 'Subtrai o lucro desejado, em vez de somar.', 'É o ponto de equilíbrio contábil.', '', 'Soma os valores e não divide pela margem.'] },
    { id: 'cv-fcc06', b: 'FCC', tipo: 'ME', s: 'ms', d: 2, k: 'cv-c7', pg: 'k-kkk', q: 'Uma empresa tem grau de alavancagem operacional igual a 6. Mantidas as demais condições, se o volume de vendas aumentar 5%, o lucro operacional aumentará',
      alt: ['60%.', '30%.', '11%.', '5%.', '1,2%.'], gab: 1, com: '5% × 6 = <b>30%</b>.', ex: ['É o efeito de um aumento de 10%, e não de 5%.', '', 'Soma 6 e 5, em vez de multiplicar.', 'Ignora a alavancagem.', 'Divide 6 por 5.'] },
    { id: 'cv-fcc07', b: 'FCC', tipo: 'ME', s: 'pe', d: 2, k: 'cv-c2', pg: 'crir-', q: 'No ponto de equilíbrio contábil,',
      alt: ['o lucro desejado pelos sócios é atingido.', 'a receita é igual aos gastos fixos.', 'a margem de contribuição total é zero.', 'não há saída de caixa.', 'o resultado é igual a zero.'], gab: 4, com: 'A margem de contribuição total cobre exatamente os gastos fixos.', ex: ['Isso é o ponto de equilíbrio econômico.', 'A receita cobre também os gastos variáveis.', 'Zero é o resultado; a margem iguala os fixos.', 'O conceito não trata do caixa.', ''] },
    { id: 'cv-fcc08', b: 'FCC', tipo: 'ME', s: 'mc', d: 2, k: 'cv-c1', pg: 'kk-kk', q: 'Um produto é vendido por R$ 80 e tem gastos variáveis unitários de R$ 48. O índice de margem de contribuição é de',
      alt: ['66,7%.', '60%.', '40%.', '32%.', '1,67%.'], gab: 2, com: '(80 − 48) ÷ 80 = 32 ÷ 80 = <b>40%</b>.', ex: ['Divide a margem pelos gastos variáveis.', 'É a participação dos gastos variáveis no preço.', '', 'Lê a margem de R$ 32 como percentual.', 'Divide o preço pelos gastos variáveis.'] },
    { id: 'cv-fcc09', b: 'FCC', tipo: 'ME', s: 'ms', d: 2, k: 'cv-c5', pg: 'iiii-', q: 'Mantidas as demais condições, aumenta a margem de segurança',
      alt: ['o aumento dos gastos fixos.', 'o aumento do custo variável unitário.', 'a redução do preço de venda.', 'a redução da quantidade vendida.', 'o aumento da quantidade vendida.'], gab: 4, com: 'Vender mais afasta a empresa do ponto de equilíbrio.', ex: ['Ele eleva o ponto de equilíbrio e reduz a folga.', 'Ele reduz a margem unitária e eleva o equilíbrio.', 'Ela eleva o ponto de equilíbrio.', 'Ela aproxima a empresa do equilíbrio.', ''] }
  ]
});

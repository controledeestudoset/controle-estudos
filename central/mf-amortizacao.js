/* Central de Estudos — Matemática Financeira › Sistemas de amortização. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-amortizacao', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧱 A prestação tem duas partes', ini: 'cada parcela paga duas coisas: um pedaço da dívida e o aluguel do dinheiro, que são os juros. Só o pedaço da dívida faz o saldo cair.', h: `
      <p><b>Prestação = amortização + juros</b></p>
      <ul><li><b>Juros</b> = taxa × <b>saldo devedor anterior</b>.</li>
      <li><b>Saldo novo</b> = saldo anterior − <b>amortização</b> (e não − prestação).</li></ul>
      <p><b>Exemplo:</b> saldo de R$ 5.000, taxa de 2% e prestação de R$ 600. Juros = 100. Amortização = 500. Saldo novo = <b>R$ 4.500</b>.</p>
      <p>Isso vale no <b>SAC</b>, na <b>Price</b> e no <b>SAM</b>.</p>` },
    { t: '📉 SAC: amortização constante', ini: 'você devolve sempre o mesmo pedaço da dívida. Como o saldo diminui, os juros também diminuem, e a parcela fica cada vez menor.', h: `
      <p><b>Amortização = dívida ÷ número de parcelas</b></p>
      <p><b>Exemplo:</b> R$ 1.200 em 4 parcelas, a 10%. Amortização: R$ 300.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nº</th><th>Juros</th><th>Prestação</th><th>Saldo</th></tr></thead><tbody>
      <tr><td>1</td><td>120</td><td>420</td><td>900</td></tr><tr><td>2</td><td>90</td><td>390</td><td>600</td></tr>
      <tr><td>3</td><td>60</td><td>360</td><td>300</td></tr><tr><td>4</td><td>30</td><td>330</td><td>0</td></tr></tbody></table></div>
      <p>Juros e prestação caem sempre o mesmo valor: <b>amortização × taxa</b> (300 × 10% = 30).</p>` },
    { t: '🟰 Price: prestação constante', ini: 'você paga sempre o mesmo valor. No começo, quase tudo são juros. Com o tempo, a parte dos juros cai e a da dívida cresce.', h: `
      <p><b>Prestação = dívida × i ÷ (1 − (1 + i)<sup>−n</sup>)</b></p>
      <p><b>Exemplo:</b> R$ 2.100 em 2 parcelas, a 10%. Prestação: <b>R$ 1.210</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Nº</th><th>Juros</th><th>Amortização</th><th>Saldo</th></tr></thead><tbody>
      <tr><td>1</td><td>210</td><td>1.000</td><td>1.100</td></tr><tr><td>2</td><td>110</td><td>1.100</td><td>0</td></tr></tbody></table></div>
      <ul><li>A amortização <b>cresce</b>: cada uma é a anterior × <b>(1 + i)</b>.</li>
      <li><b>Taxa anual com parcelas mensais:</b> na Tabela Price, use a <b>proporcional</b>. 12% ao ano → 1% ao mês.</li></ul>` },
    { t: '⚖️ SAM: o meio do caminho', ini: 'é a média entre os outros dois. Calcule a parcela no SAC, calcule na Price, some e divida por dois.', h: `
      <p><b>Prestação SAM = (prestação SAC + prestação Price) ÷ 2</b></p>
      <p><b>Exemplo:</b> R$ 2.100 em 2 parcelas, a 10%.</p>
      <ul><li>1ª no SAC: 1.050 + 210 = 1.260.</li><li>1ª na Price: 1.210.</li><li>1ª no SAM: (1.260 + 1.210) ÷ 2 = <b>R$ 1.235</b>.</li></ul>
      <p>As prestações do SAM são <b>decrescentes</b>.</p>` },
    { t: '🆚 Comparando os sistemas', ini: 'no SAC, você começa pagando mais e termina pagando menos. Como a dívida cai mais rápido, no fim paga menos juros.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>SAC</th><th>Price</th></tr></thead><tbody>
      <tr><td><b>Amortização</b></td><td><b>Constante</b></td><td>Crescente</td></tr>
      <tr><td><b>Prestação</b></td><td>Decrescente</td><td><b>Constante</b></td></tr>
      <tr><td><b>Juros</b></td><td>Decrescentes</td><td>Decrescentes</td></tr>
      <tr><td><b>1ª prestação</b></td><td><b>Maior</b></td><td>Menor</td></tr>
      <tr><td><b>Total de juros</b></td><td>Menor</td><td><b>Maior</b></td></tr></tbody></table></div>
      <p>O <b>SAM</b> fica sempre <b>entre os dois</b>. A comparação vale para a mesma dívida, taxa e prazo.</p>` }
  ],
  bizus: ['O saldo cai pela amortização, nunca pela prestação.', 'SAC: o A constante é o da Amortização.', 'PRICE: PREÇO fixo todo mês.', 'SAM: some, ache a metade.', 'SAC dói no começo e alivia no fim.'],
  jogos: [
    { id: 'am-j1', tipo: 'liga', t: 'Saldo de R$ 1.000, taxa de 2%, prestação de R$ 120. Quanto é?', op: ['R$ 20', 'R$ 100', 'R$ 900'], itens: [
      { q: 'Juros', r: 0, e: '1.000 × 2%.' }, { q: 'Amortização', r: 1, e: '120 − 20.' }, { q: 'Saldo novo', r: 2, e: '1.000 − 100.' }] },
    { id: 'am-j2', tipo: 'liga', t: 'SAC: R$ 1.000 em 10 parcelas, a 5%. Quanto é?', op: ['R$ 100', 'R$ 150', 'R$ 145'], itens: [
      { q: 'Cada amortização', r: 0, e: '1.000 ÷ 10.' }, { q: '1ª prestação', r: 1, e: '100 + 50 de juros.' }, { q: '2ª prestação', r: 2, e: '100 + 5% de 900.' }] },
    { id: 'am-j3', tipo: 'liga', t: 'Na Price, o que acontece ao longo do tempo?', op: ['Fica igual', 'Cresce', 'Diminui'], itens: [
      { q: 'Prestação', r: 0, e: 'É constante.' }, { q: 'Amortização', r: 1, e: 'Cresce a cada parcela.' }, { q: 'Juros', r: 2, e: 'O saldo cai, os juros também.' }] },
    { id: 'am-j4', tipo: 'liga', t: 'Qual a prestação no SAM?', op: ['R$ 550', 'R$ 700'], itens: [
      { q: 'SAC 600, Price 500', r: 0, e: '(600 + 500) ÷ 2.' }, { q: 'SAC 800, Price 600', r: 1, e: '(800 + 600) ÷ 2.' }] },
    { id: 'am-j5', tipo: 'separa', t: 'SAC ou Price?', op: ['SAC', 'Price'], itens: [
      { q: '1ª prestação maior', r: 0, e: 'Começa pagando mais.' }, { q: 'Total de juros maior', r: 1, e: 'A dívida cai mais devagar.' }, { q: 'Amortização constante', r: 0, e: 'É o próprio nome do sistema.' }] }
  ],
  lei: [],
  subs: [['comum', 'Prestação, juros e saldo'], ['sac', 'SAC'], ['price', 'Price'], ['sam', 'SAM e comparação']],
  tec: [],
  cards: [
    { id: 'am-c1', f: 'Do que é feita a prestação?', v: '<b>Amortização + juros</b>' },
    { id: 'am-c2', f: 'Juros do período: sobre qual valor?', v: 'Sobre o <b>saldo devedor anterior</b>.' },
    { id: 'am-c3', f: 'SAC: o que é constante?', v: 'A <b>amortização</b>.<br>(dívida ÷ nº de parcelas)' },
    { id: 'am-c4', f: 'SAC: quanto a prestação cai por período?', v: '<b>Amortização × taxa</b>' },
    { id: 'am-c5', f: 'Price: o que é constante?', v: 'A <b>prestação</b>.' },
    { id: 'am-c6', f: 'Price: como a amortização evolui?', v: 'Cresce: <b>× (1 + i)</b> a cada parcela.' },
    { id: 'am-c7', f: 'Como achar a prestação no SAM?', v: '<b>Média</b> entre SAC e Price.' },
    { id: 'am-c8', f: 'SAC × Price: quem paga mais juros no total?', v: '<b>Price</b>' },
    { id: 'am-c9', f: 'SAC: saldo depois de k parcelas?', v: '<b>Dívida − k × amortização</b>' },
    { id: 'am-c10', f: 'Tabela Price, 12% ao ano, parcelas mensais: que taxa usar?', v: '<b>1% ao mês</b> (proporcional)' }
  ],
  questoes: [
    { id: 'am-ce01', b: 'Cebraspe', tipo: 'CE', s: 'sac', d: 1, k: 'am-c3', q: 'No Sistema de Amortização Constante (SAC), a amortização é igual em todas as parcelas, e as prestações são decrescentes.', gab: 'C', com: 'A amortização não muda, e os juros caem com o saldo. Por isso, a <b>prestação diminui</b>.' },
    { id: 'am-ce02', b: 'Cebraspe', tipo: 'CE', s: 'price', d: 2, k: 'am-c6', pg: 'i', q: 'No sistema Price, a parcela de amortização diminui a cada prestação.', gab: 'E', x: ['diminui', 'aumenta'], com: '<b>O correto seria:</b> <b>aumenta</b>. A prestação é constante e os juros caem com o saldo; logo, sobra mais para amortizar.' },
    { id: 'am-ce03', b: 'Cebraspe', tipo: 'CE', s: 'comum', d: 2, k: 'am-c2', pg: 't', q: 'Tanto no SAC quanto no sistema Price, os juros de cada período são calculados sobre o valor inicial da dívida.', gab: 'E', x: ['o valor inicial da dívida', 'o saldo devedor do período anterior'], com: '<b>O correto seria:</b> <b>o saldo devedor do período anterior</b>. Só na primeira parcela ele coincide com o valor inicial.' },
    { id: 'am-ce04', b: 'Cebraspe', tipo: 'CE', s: 'sac', d: 2, k: 'am-c9', q: 'Uma dívida de R$ 12.000,00 será paga em 12 parcelas mensais pelo SAC. Logo após o pagamento da quinta parcela, o saldo devedor será de R$ 7.000,00.', gab: 'C', com: 'Amortização: 12.000 ÷ 12 = 1.000. Depois de 5 parcelas: 12.000 − 5 × 1.000 = <b>R$ 7.000,00</b>.' },
    { id: 'am-ce05', b: 'Cebraspe', tipo: 'CE', s: 'sac', d: 3, k: 'am-c4', pg: 'k', q: 'Uma dívida de R$ 10.000,00 será paga em 10 parcelas mensais pelo SAC, à taxa de 2% ao mês. Nesse caso, cada prestação será R$ 200,00 menor que a anterior.', gab: 'E', x: ['R$ 200,00 menor', 'R$ 20,00 menor'], com: '<b>O correto seria:</b> a queda é amortização × taxa: 1.000 × 2% = <b>R$ 20,00</b>. Os R$ 200,00 são os juros da primeira parcela.' },
    { id: 'am-ce06', b: 'Cebraspe', tipo: 'CE', s: 'price', d: 2, k: 'am-c1', q: 'Uma dívida de R$ 20.000,00 será paga pelo sistema Price, à taxa de 1% ao mês, com prestações mensais de R$ 1.776,98. A amortização contida na primeira prestação é de R$ 1.576,98.', gab: 'C', com: 'Juros: 1% de 20.000 = 200. Amortização: 1.776,98 − 200 = <b>R$ 1.576,98</b>.' },
    { id: 'am-ce07', b: 'Cebraspe', tipo: 'CE', s: 'sam', d: 3, k: 'am-c8', q: 'Para a mesma dívida, a mesma taxa e o mesmo número de parcelas, superior a um, o total de juros pago no sistema Price é maior que no SAC.', gab: 'C', com: 'No SAC, a dívida cai mais rápido no começo. Com saldos menores, os <b>juros totais são menores</b>.' },
    { id: 'am-ce08', b: 'Cebraspe', tipo: 'CE', s: 'sam', d: 2, k: 'am-c7', q: 'No Sistema de Amortização Misto (SAM), cada prestação é a média aritmética das prestações correspondentes do SAC e do sistema Price.', gab: 'C', com: 'É a definição do SAM: <b>(SAC + Price) ÷ 2</b>, parcela por parcela.' },
    { id: 'am-ce09', b: 'Cebraspe', tipo: 'CE', s: 'price', d: 3, k: 'am-c10', pg: 'c', q: 'Em um financiamento pela Tabela Price com taxa nominal de 12% ao ano e prestações mensais, a taxa mensal usada é a equivalente a 12% ao ano em juros compostos.', gab: 'E', x: ['equivalente a 12% ao ano em juros compostos', 'proporcional, de 1% ao mês'], com: '<b>O correto seria:</b> usa-se a taxa <b>proporcional</b>: 12% ÷ 12 = <b>1% ao mês</b>.' },
    { id: 'am-fgv01', b: 'FGV', tipo: 'ME', s: 'sac', d: 2, k: 'am-c3', pg: 'kkkk-', q: 'Uma dívida de R$ 24.000,00 será paga em 12 parcelas mensais pelo SAC, à taxa de 2% ao mês. O valor da primeira prestação é:',
      alt: ['R$ 2.000,00;', 'R$ 2.040,00;', 'R$ 2.269,43;', 'R$ 2.440,00;', 'R$ 2.480,00.'], gab: 4, com: 'Amortização: 24.000 ÷ 12 = 2.000. Juros: 2% de 24.000 = 480. Prestação: <b>R$ 2.480,00</b>.', ex: ['É só a amortização.', 'É a última prestação.', 'É a prestação pelo sistema Price.', 'É a segunda prestação.', ''] },
    { id: 'am-fgv02', b: 'FGV', tipo: 'ME', s: 'sac', d: 3, k: 'am-c9', pg: 'kk-kk', q: 'Uma dívida de R$ 18.000,00 será paga em 9 parcelas mensais pelo SAC, à taxa de 3% ao mês. O valor da quinta prestação é:',
      alt: ['R$ 2.000,00;', 'R$ 2.240,00;', 'R$ 2.300,00;', 'R$ 2.360,00;', 'R$ 2.540,00.'], gab: 2, com: 'Amortização: 2.000. Antes da quinta, foram pagas 4: saldo de 18.000 − 8.000 = 10.000. Juros: 300. Prestação: <b>R$ 2.300,00</b>.', ex: ['É só a amortização.', 'Usa o saldo depois da quinta parcela: é a sexta prestação.', '', 'É a quarta prestação.', 'É a primeira prestação.'] },
    { id: 'am-fgv03', b: 'FGV', tipo: 'ME', s: 'price', d: 2, k: 'am-c2', pg: 'kk-kk', q: 'Uma dívida de R$ 10.000,00 é paga pelo sistema Price, à taxa de 3% ao mês, com prestações mensais de R$ 1.172,31. Logo após o pagamento da primeira prestação, o saldo devedor é:',
      alt: ['R$ 8.827,69;', 'R$ 9.000,00;', 'R$ 9.127,69;', 'R$ 9.427,69;', 'R$ 9.700,00.'], gab: 2, com: 'Juros: 300. Amortização: 1.172,31 − 300 = 872,31. Saldo: 10.000 − 872,31 = <b>R$ 9.127,69</b>.', ex: ['Subtrai a prestação inteira, e não só a amortização.', 'Seria o saldo no SAC, com 10 parcelas.', '', 'Soma os juros de novo ao saldo correto.', 'Subtrai os juros, e não a amortização.'] },
    { id: 'am-fgv04', b: 'FGV', tipo: 'ME', s: 'price', d: 3, k: 'am-c6', pg: 'kkk-k', q: 'Em um financiamento pelo sistema Price, à taxa de 10% ao período, a primeira amortização foi de R$ 1.000,00. A terceira amortização será de:',
      alt: ['R$ 1.000,00;', 'R$ 1.100,00;', 'R$ 1.200,00;', 'R$ 1.210,00;', 'R$ 1.331,00.'], gab: 3, com: 'Na Price, cada amortização é a anterior × 1,1. Da primeira para a terceira são dois passos: 1.000 × 1,1² = <b>R$ 1.210,00</b>.', ex: ['Seria constante no SAC.', 'É a segunda amortização.', 'Soma 10% do valor inicial em cada passo.', '', 'É a quarta amortização.'] },
    { id: 'am-fgv05', b: 'FGV', tipo: 'ME', s: 'sam', d: 3, k: 'am-c7', pg: 'kkk-k', q: 'Uma dívida de R$ 2.100,00 será paga em 2 parcelas mensais, à taxa de 10% ao mês. Pelo sistema Price, a prestação é de R$ 1.210,00. Pelo SAM, a primeira prestação é de:',
      alt: ['R$ 1.050,00;', 'R$ 1.182,50;', 'R$ 1.210,00;', 'R$ 1.235,00;', 'R$ 1.260,00.'], gab: 3, com: 'Primeira no SAC: 1.050 + 210 = 1.260. No SAM: (1.260 + 1.210) ÷ 2 = <b>R$ 1.235,00</b>.', ex: ['É a amortização do SAC.', 'É a segunda prestação do SAM.', 'É a prestação da Price.', '', 'É a primeira prestação do SAC.'] },
    { id: 'am-fgv06', b: 'FGV', tipo: 'ME', s: 'sam', d: 2, k: 'am-c8', pg: 'icc-c', q: 'Uma mesma dívida pode ser paga em 24 parcelas pelo SAC ou pelo sistema Price, à mesma taxa. É correto afirmar que:',
      alt: ['a última prestação é maior no SAC;', 'o total de juros é igual nos dois sistemas;', 'a amortização é constante no sistema Price;', 'a primeira prestação é maior no SAC;', 'a prestação é constante no SAC.'], gab: 3, com: 'O SAC começa com prestação <b>maior</b> e termina com prestação menor.', ex: ['No fim, a prestação do SAC é a menor.', 'Na Price, o total é maior.', 'Ela é constante no SAC; na Price, cresce.', '', 'Ela é constante na Price; no SAC, diminui.'] },
    { id: 'am-fgv07', b: 'FGV', tipo: 'ME', s: 'price', d: 3, k: 'am-c5', pg: 'k-kkk', q: 'Um empréstimo será pago em 2 prestações anuais iguais de R$ 1.210,00, a primeira um ano após a contratação, à taxa de 10% ao ano. O valor do empréstimo é:',
      alt: ['R$ 2.000,00;', 'R$ 2.100,00;', 'R$ 2.178,00;', 'R$ 2.200,00;', 'R$ 2.420,00.'], gab: 1, com: 'Traga cada prestação para hoje: 1.210 ÷ 1,1 + 1.210 ÷ 1,21 = 1.100 + 1.000 = <b>R$ 2.100,00</b>.', ex: ['Desconta dois anos das duas prestações.', '', 'Tira 10% do total pago.', 'Desconta um ano das duas prestações.', 'Soma as prestações sem descontar os juros.'] },
    { id: 'am-fcc01', b: 'FCC', tipo: 'ME', s: 'sac', d: 2, k: 'am-c4', pg: 'kkk-k', q: 'Uma dívida de R$ 30.000,00 será paga em 20 parcelas mensais pelo SAC, à taxa de 1% ao mês. O valor da segunda prestação é',
      alt: ['R$ 1.500,00.', 'R$ 1.515,00.', 'R$ 1.770,00.', 'R$ 1.785,00.', 'R$ 1.800,00.'], gab: 3, com: 'Amortização: 1.500. Saldo após a primeira: 28.500. Juros: 285. Prestação: <b>R$ 1.785,00</b>.', ex: ['É só a amortização.', 'É a última prestação.', 'É a terceira prestação.', '', 'É a primeira prestação.'] },
    { id: 'am-fcc02', b: 'FCC', tipo: 'ME', s: 'sac', d: 2, k: 'am-c9', pg: 'kk-kk', q: 'Uma dívida de R$ 40.000,00 será paga em 20 parcelas mensais pelo SAC. Logo após o pagamento da oitava parcela, o saldo devedor será de',
      alt: ['R$ 16.000,00.', 'R$ 22.000,00.', 'R$ 24.000,00.', 'R$ 26.000,00.', 'R$ 38.000,00.'], gab: 2, com: 'Amortização: 2.000. Saldo: 40.000 − 8 × 2.000 = <b>R$ 24.000,00</b>.', ex: ['É o valor já amortizado.', 'É o saldo depois de 9 parcelas.', '', 'É o saldo depois de 7 parcelas.', 'É o saldo depois de 1 parcela.'] },
    { id: 'am-fcc03', b: 'FCC', tipo: 'ME', s: 'price', d: 2, k: 'am-c1', pg: 'kk-kk', q: 'Em certo mês de um financiamento pelo sistema Price, a prestação é de R$ 2.000,00 e os juros são de R$ 650,00. A amortização nesse mês é de',
      alt: ['R$ 650,00.', 'R$ 1.300,00.', 'R$ 1.350,00.', 'R$ 2.000,00.', 'R$ 2.650,00.'], gab: 2, com: 'Amortização = prestação − juros = 2.000 − 650 = <b>R$ 1.350,00</b>.', ex: ['São os juros.', 'É o dobro dos juros.', '', 'É a prestação inteira.', 'Soma os juros à prestação, que já os inclui.'] },
    { id: 'am-fcc04', b: 'FCC', tipo: 'ME', s: 'price', d: 3, k: 'am-c2', pg: 'kk-kk', q: 'Em um financiamento, o saldo devedor é de R$ 5.000,00, a taxa é de 2% ao mês e a prestação é de R$ 600,00. Logo após o pagamento da próxima prestação, o saldo devedor será de',
      alt: ['R$ 4.400,00.', 'R$ 4.488,00.', 'R$ 4.500,00.', 'R$ 4.900,00.', 'R$ 5.100,00.'], gab: 2, com: 'Juros: 100. Amortização: 600 − 100 = 500. Saldo: 5.000 − 500 = <b>R$ 4.500,00</b>.', ex: ['Subtrai a prestação inteira.', 'Subtrai a prestação antes de calcular os juros.', '', 'Subtrai os juros, e não a amortização.', 'Só soma os juros e ignora o pagamento.'] },
    { id: 'am-fcc05', b: 'FCC', tipo: 'ME', s: 'sac', d: 3, k: 'am-c4', pg: 'kk-kk', q: 'Uma dívida de R$ 12.000,00 será paga em 6 parcelas mensais pelo SAC, à taxa de 5% ao mês. O total de juros pagos será de',
      alt: ['R$ 600,00.', 'R$ 1.500,00.', 'R$ 2.100,00.', 'R$ 3.600,00.', 'R$ 14.100,00.'], gab: 2, com: 'Os saldos são 12.000, 10.000, 8.000, 6.000, 4.000 e 2.000, que somam 42.000. Juros: 5% de 42.000 = <b>R$ 2.100,00</b>.', ex: ['São os juros da primeira parcela.', 'Esquece os juros sobre o primeiro saldo.', '', 'Calcula os juros sempre sobre a dívida inicial.', 'É o total pago, e não só os juros.'] },
    { id: 'am-fcc06', b: 'FCC', tipo: 'ME', s: 'sam', d: 2, k: 'am-c4', pg: 'c-ccc', q: 'Sobre os sistemas de amortização, em dívidas com mais de duas parcelas, é correto afirmar que',
      alt: ['no sistema Price, os juros são constantes.', 'no SAC, os juros diminuem o mesmo valor a cada parcela.', 'no sistema Price, a amortização diminui.', 'no SAC, a amortização diminui.', 'no SAM, as prestações são constantes.'], gab: 1, com: 'No SAC, o saldo cai sempre o mesmo valor. Por isso, os juros também caem <b>o mesmo valor</b> a cada parcela.', ex: ['Constante é a prestação; os juros caem.', '', 'A amortização cresce.', 'A amortização é constante.', 'Elas diminuem, porque metade vem do SAC.'] },
    { id: 'am-fcc07', b: 'FCC', tipo: 'ME', s: 'price', d: 3, k: 'am-c5', pg: 'kk-kk', q: 'Um empréstimo de R$ 10.000,00 será pago em 12 prestações mensais iguais pelo sistema Price, à taxa de 2% ao mês. Considerando 1,02<sup>−12</sup> = 0,7885, o valor de cada prestação é, aproximadamente,',
      alt: ['R$ 253,65.', 'R$ 833,33.', 'R$ 945,63.', 'R$ 1.033,33.', 'R$ 1.056,87.'], gab: 2, com: 'Prestação = 10.000 × 0,02 ÷ (1 − 0,7885) = 200 ÷ 0,2115 ≈ <b>R$ 945,63</b>.', ex: ['Divide 200 por 0,7885, sem fazer 1 − 0,7885.', 'Divide a dívida por 12 e ignora os juros.', '', 'É a primeira prestação do SAC.', 'Divide o montante composto por 12.'] },
    { id: 'am-fcc08', b: 'FCC', tipo: 'ME', s: 'price', d: 2, k: 'am-c10', pg: 'k-kkk', q: 'Um financiamento de R$ 50.000,00 pela Tabela Price tem taxa nominal de 18% ao ano e prestações mensais. Os juros contidos na primeira prestação são de',
      alt: ['R$ 694,42.', 'R$ 750,00.', 'R$ 2.250,00.', 'R$ 4.500,00.', 'R$ 9.000,00.'], gab: 1, com: 'Taxa proporcional: 18% ÷ 12 = 1,5% ao mês. Juros: 1,5% de 50.000 = <b>R$ 750,00</b>.', ex: ['Usa a taxa mensal equivalente em juros compostos.', '', 'Usa a taxa de um trimestre.', 'Usa a taxa de um semestre.', 'Usa a taxa do ano inteiro.'] }
  ]
});

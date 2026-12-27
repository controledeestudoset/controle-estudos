/* Central de Estudos — Matemática Financeira › Equivalência de capitais e rendas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-rendas', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🗓️ Capitais equivalentes', ini: 'R$ 100 hoje e R$ 100 daqui a um ano não valem o mesmo. Para comparar, leve os dois para a mesma data.', h: `
      <p><b>Nunca some</b> valores de datas diferentes. Primeiro, leve todos à <b>mesma data</b>, chamada <b>data focal</b>.</p>
      <ul><li>Para a <b>frente</b>: multiplique por (1 + i)<sup>n</sup>.</li><li>Para <b>trás</b>: divida por (1 + i)<sup>n</sup>.</li></ul>
      <p><b>Exemplo:</b> a 10% ao ano, R$ 5.000 hoje equivalem a 5.000 × 1,21 = <b>R$ 6.050</b> em 2 anos.</p>
      <p><b>A data focal importa?</b></p>
      <ul><li>Juros <b>compostos</b>: <b>não</b>. Equivale em uma data, equivale em todas.</li><li>Juros <b>simples</b>: <b>sim</b>. A resposta muda com a data.</li></ul>` },
    { t: '📆 Renda postecipada', ini: 'é uma fila de parcelas iguais. Na postecipada, a primeira só vem no fim do primeiro mês.', h: `
      <p><b>Valor atual</b> = soma das parcelas, cada uma trazida para <b>hoje</b>.</p>
      <p><b>Exemplo:</b> 2 parcelas de R$ 1.210, a 10%.</p>
      <p>1.210 ÷ 1,10 + 1.210 ÷ 1,21 = 1.100 + 1.000 = <b>R$ 2.100</b>.</p>
      <p><b>Com muitas parcelas:</b> valor atual = parcela × <b>fator</b>.</p>
      <p>Fator = (1 − (1 + i)<sup>−n</sup>) ÷ i. A prova costuma <b>dar</b> esse número.</p>
      <p><b>Para achar a parcela:</b> valor financiado <b>÷</b> fator.</p>` },
    { t: '⏩ Antecipada e diferida', ini: 'antecipada: a primeira parcela é no ato. Diferida: há uma folga antes de começar a pagar.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Renda</th><th>1ª parcela</th><th>Valor atual</th></tr></thead><tbody>
      <tr><td><b>Postecipada</b></td><td>Fim do 1º período</td><td>Base da comparação</td></tr>
      <tr><td><b>Antecipada</b></td><td>No <b>ato</b></td><td>Postecipada <b>× (1 + i)</b></td></tr>
      <tr><td><b>Diferida</b></td><td>Após a <b>carência</b></td><td>Postecipada <b>÷ (1 + i)<sup>c</sup></b></td></tr></tbody></table></div>
      <p><b>c</b> = períodos de carência. Com 2 parcelas de R$ 1.210, a 10%:</p>
      <ul><li>antecipada: 2.100 × 1,10 = <b>2.310</b>;</li><li>diferida em 1 mês: 2.100 ÷ 1,10 ≈ <b>1.909</b>.</li></ul>` },
    { t: '🐷 Valor futuro dos depósitos', ini: 'você guarda o mesmo valor todo mês. O primeiro depósito rende mais tempo; o último não rende nada.', h: `
      <p><b>Exemplo:</b> 3 depósitos de R$ 1.000, no fim de cada ano, a 10%. Saldo logo após o último:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Depósito</th><th>Rende</th><th>Vira</th></tr></thead><tbody>
      <tr><td>1º</td><td>2 anos</td><td>1.210</td></tr><tr><td>2º</td><td>1 ano</td><td>1.100</td></tr>
      <tr><td>3º</td><td>0</td><td>1.000</td></tr><tr><td><b>Total</b></td><td></td><td><b>3.310</b></td></tr></tbody></table></div>
      <p><b>Fórmula:</b> parcela × ((1 + i)<sup>n</sup> − 1) ÷ i.</p>
      <p><b>Um ano depois do último depósito:</b> multiplique mais uma vez por (1 + i).</p>` },
    { t: '♾️ Renda perpétua', ini: 'é a renda que nunca acaba. Basta ter um capital cujo juro de cada mês pague a parcela.', h: `
      <p><b>Valor atual = parcela ÷ taxa</b></p>
      <p><b>Exemplo:</b> R$ 500 por mês, para sempre, a 2% ao mês: 500 ÷ 0,02 = <b>R$ 25.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Variação</th><th>Conta</th></tr></thead><tbody>
      <tr><td><b>Antecipada</b> (1ª no ato)</td><td>Parcela ÷ taxa <b>+ parcela</b></td></tr>
      <tr><td><b>Crescente</b> (cresce g por período)</td><td>1ª parcela ÷ <b>(taxa − g)</b></td></tr></tbody></table></div>
      <p>A crescente só funciona se a <b>taxa for maior que g</b>.</p>` }
  ],
  bizus: ['Mesma data antes de somar.', 'Parcela = financiado ÷ fator.', 'No ato, multiplica; com carência, divide.', 'O último depósito não rende.', 'Para sempre? Parcela dividida pela taxa.'],
  jogos: [
    { id: 'rr-j1', tipo: 'separa', t: 'A 10% ao ano, compostos. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'R$ 100 hoje equivalem a R$ 110 em 1 ano', r: 0, e: '100 × 1,10.' }, { q: 'R$ 100 hoje equivalem a R$ 120 em 2 anos', r: 1, e: 'São R$ 121: 100 × 1,21.' }] },
    { id: 'rr-j2', tipo: 'separa', t: 'Na renda postecipada, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A primeira parcela vence no fim do primeiro período', r: 0, e: 'É a definição.' }, { q: 'O valor atual é a soma simples das parcelas', r: 1, e: 'Cada uma deve ser trazida para hoje.' }] },
    { id: 'rr-j3', tipo: 'liga', t: 'Qual renda?', op: ['Antecipada', 'Diferida', 'Postecipada'], itens: [
      { q: 'Primeira parcela no ato da compra', r: 0, e: 'Sem espera.' }, { q: 'Compre agora e comece a pagar em 90 dias, com parcelas mensais', r: 1, e: 'Há carência.' }, { q: 'Primeira parcela mensal em 30 dias', r: 2, e: 'No fim do primeiro mês.' }] },
    { id: 'rr-j4', tipo: 'separa', t: 'Depósitos no fim de cada mês. Logo após o último, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O último depósito ainda não rendeu juros', r: 0, e: 'Acabou de entrar.' }, { q: 'Todos os depósitos renderam o mesmo', r: 1, e: 'O primeiro rendeu mais.' }] },
    { id: 'rr-j5', tipo: 'liga', t: 'R$ 100 por mês, para sempre, a 1% ao mês. Qual o valor atual?', op: ['R$ 10.000', 'R$ 10.100'], itens: [
      { q: 'Primeira parcela em 30 dias', r: 0, e: '100 ÷ 0,01.' }, { q: 'Primeira parcela no ato', r: 1, e: '10.000 + 100.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['equ', 'Equivalência de capitais'], ['pos', 'Renda postecipada'], ['ant', 'Antecipada e diferida'], ['fut', 'Valor futuro'], ['per', 'Renda perpétua']],
  tec: [],
  cards: [
    { id: 'rr-c1', f: 'Como comparar valores de datas diferentes?', v: 'Leve todos à <b>mesma data</b>' },
    { id: 'rr-c2', f: 'A data focal muda a equivalência?', v: '• Compostos: <b>não</b><br>• Simples: <b>sim</b>' },
    { id: 'rr-c3', f: 'Como achar a parcela com o fator?', v: 'Valor financiado <b>÷ fator</b>' },
    { id: 'rr-c4', f: 'Valor atual da antecipada?', v: 'Postecipada <b>× (1 + i)</b>' },
    { id: 'rr-c5', f: 'Valor atual da diferida?', v: 'Postecipada <b>÷ (1 + i)</b>, uma vez por período de carência' },
    { id: 'rr-c6', f: 'O último depósito rende até quando?', v: '<b>Não rende</b>, se o saldo é visto logo após ele' },
    { id: 'rr-c7', f: 'Valor atual da renda perpétua?', v: 'Parcela <b>÷ taxa</b>' },
    { id: 'rr-c8', f: 'Perpétua com a primeira parcela no ato?', v: 'Parcela ÷ taxa <b>+ parcela</b>' },
    { id: 'rr-c9', f: 'Perpétua que cresce g por período?', v: '1ª parcela <b>÷ (taxa − g)</b>' }
  ],
  questoes: [
    { id: 'rr-ce01', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 1, k: 'rr-c1', pg: 'r', q: 'Para comparar capitais com vencimentos diferentes, basta somar os seus valores nominais.', gab: 'E', x: ['basta somar os seus valores nominais', 'é preciso levá-los à mesma data'], com: '<b>O correto seria:</b> o valor do dinheiro muda com o tempo. A comparação exige a <b>mesma data focal</b>.' },
    { id: 'rr-ce02', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 2, k: 'rr-c1', q: 'À taxa de 10% ao ano, em juros compostos, R$ 5.000,00 hoje equivalem a R$ 6.050,00 daqui a dois anos.', gab: 'C', com: '5.000 × 1,21 = <b>6.050</b>.' },
    { id: 'rr-ce03', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 2, k: 'rr-c2', q: 'Em juros compostos, dois conjuntos de capitais equivalentes em uma data são equivalentes em qualquer outra data, à mesma taxa.', gab: 'C', com: 'Mudar de data multiplica <b>os dois lados</b> pelo mesmo fator.' },
    { id: 'rr-ce04', b: 'Cebraspe', tipo: 'CE', s: 'equ', d: 3, k: 'rr-c2', pg: 'x', q: 'Em juros simples, a equivalência entre dois conjuntos de capitais não depende da data focal escolhida.', gab: 'E', x: ['não depende', 'depende'], com: '<b>O correto seria:</b> nos juros simples, a escolha da data <b>muda</b> o resultado. Isso não ocorre nos compostos.' },
    { id: 'rr-ce05', b: 'Cebraspe', tipo: 'CE', s: 'ant', d: 2, k: 'rr-c4', pg: 'i', q: 'Com as mesmas parcelas, o mesmo número de pagamentos e a mesma taxa positiva, o valor atual da renda antecipada é menor do que o da postecipada.', gab: 'E', x: ['menor', 'maior'], com: '<b>O correto seria:</b> na antecipada, cada parcela vem <b>um período antes</b>. O valor atual é multiplicado por (1 + i).' },
    { id: 'rr-ce06', b: 'Cebraspe', tipo: 'CE', s: 'ant', d: 3, k: 'rr-c5', q: 'O valor atual de uma renda com dois meses de carência é igual ao da mesma renda postecipada, sem carência, dividido por (1 + i)², em que i é a taxa mensal.', gab: 'C', com: 'Todas as parcelas são adiadas em <b>dois meses</b>. Por isso, divide-se duas vezes por (1 + i).' },
    { id: 'rr-ce07', b: 'Cebraspe', tipo: 'CE', s: 'fut', d: 3, k: 'rr-c6', pg: 'k', q: 'Três depósitos anuais de R$ 2.000,00, a 10% ao ano, somam, imediatamente após o terceiro depósito, R$ 6.600,00.', gab: 'E', x: ['R$ 6.600,00', 'R$ 6.620,00'], com: '<b>O correto seria:</b> 2.420 + 2.200 + 2.000 = <b>6.620</b>. O último depósito ainda não rendeu.' },
    { id: 'rr-ce08', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'rr-c7', q: 'À taxa de 2% ao mês, uma renda perpétua postecipada de R$ 500,00 mensais tem valor atual de R$ 25.000,00.', gab: 'C', com: '500 ÷ 0,02 = <b>25.000</b>. Os juros de cada mês pagam a parcela.' },
    { id: 'rr-ce09', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'rr-c8', pg: 'k', q: 'Uma renda perpétua de R$ 500,00 mensais, com a primeira parcela paga no ato, à taxa de 2% ao mês, tem valor atual de R$ 25.000,00.', gab: 'E', x: ['R$ 25.000,00', 'R$ 25.500,00'], com: '<b>O correto seria:</b> soma-se a parcela do ato: 25.000 + 500 = <b>25.500</b>.' },
    { id: 'rr-fgv01', b: 'FGV', tipo: 'ME', s: 'equ', d: 2, k: 'rr-c1', pg: 'k-kkk', q: 'Um devedor tem duas dívidas: R$ 11.000,00, que vence em um mês, e R$ 12.100,00, que vence em dois meses. A taxa é de 10% ao mês, em juros compostos. Para quitar as duas hoje, ele deve pagar:',
      alt: ['R$ 19.090,91;', 'R$ 20.000,00;', 'R$ 20.790,00;', 'R$ 21.000,00;', 'R$ 23.100,00.'], gab: 1, com: '11.000 ÷ 1,10 = 10.000. 12.100 ÷ 1,21 = 10.000. Total: <b>20.000</b>.', ex: ['Trouxe a soma por dois meses.', '', 'Tirou 10% da soma.', 'Trouxe a soma por um mês só.', 'Somou valores de datas diferentes.'] },
    { id: 'rr-fgv02', b: 'FGV', tipo: 'ME', s: 'equ', d: 3, k: 'rr-c1', pg: 'kkk-k', q: 'Uma dívida de R$ 10.000,00, que vence hoje, será trocada por dois pagamentos: R$ 5.500,00 em um mês e X em dois meses. A taxa é de 10% ao mês, em juros compostos. O valor de X é:',
      alt: ['R$ 4.500,00;', 'R$ 5.000,00;', 'R$ 5.500,00;', 'R$ 6.050,00;', 'R$ 6.600,00.'], gab: 3, com: '5.500 ÷ 1,10 = 5.000 hoje. Faltam 5.000. 5.000 × 1,21 = <b>6.050</b>.', ex: ['Subtraiu 5.500 de 10.000, sem juros.', 'É o valor que falta hoje, e não em dois meses.', 'Corrigiu os 5.000 por um mês só.', '', 'Corrigiu a dívida, mas não a parcela de R$ 5.500,00.'] },
    { id: 'rr-fgv03', b: 'FGV', tipo: 'ME', s: 'pos', d: 2, k: 'rr-c3', pg: 'k-kck', q: 'Um aparelho é vendido em duas parcelas mensais de R$ 2.420,00. A primeira vence em um mês. A loja cobra 10% ao mês, em juros compostos. O preço à vista é de:',
      alt: ['R$ 4.000,00;', 'R$ 4.200,00;', 'R$ 4.400,00;', 'R$ 4.620,00;', 'R$ 4.840,00.'], gab: 1, com: '2.420 ÷ 1,10 + 2.420 ÷ 1,21 = 2.200 + 2.000 = <b>4.200</b>.', ex: ['Trouxe a soma por dois meses.', '', 'Trouxe a soma por um mês só.', 'É o valor se a primeira parcela fosse no ato.', 'Somou as parcelas, sem trazê-las para hoje.'] },
    { id: 'rr-fgv04', b: 'FGV', tipo: 'ME', s: 'ant', d: 3, k: 'rr-c4', pg: 'ck-kk', q: 'Uma loja vende um móvel em três pagamentos mensais de R$ 1.331,00, o primeiro no ato da compra. A taxa é de 10% ao mês, em juros compostos. O preço à vista é de:',
      alt: ['R$ 3.310,00;', 'R$ 3.630,00;', 'R$ 3.641,00;', 'R$ 3.993,00;', 'R$ 4.005,10.'], gab: 2, com: '1.331 + 1.331 ÷ 1,10 + 1.331 ÷ 1,21 = 1.331 + 1.210 + 1.100 = <b>3.641</b>.', ex: ['É o valor da postecipada, com a primeira parcela em um mês.', 'Trouxe a soma por um mês só.', '', 'Somou as parcelas, sem trazê-las para hoje.', 'Multiplicou o valor certo por 1,10.'] },
    { id: 'rr-fgv05', b: 'FGV', tipo: 'ME', s: 'per', d: 2, k: 'rr-c7', pg: 'kkx-k', q: 'Uma fundação quer pagar, para sempre, uma bolsa de R$ 3.000,00 no fim de cada mês. O dinheiro rende 0,5% ao mês. O capital necessário hoje é de:',
      alt: ['R$ 60.000,00;', 'R$ 150.000,00;', 'R$ 360.000,00;', 'R$ 600.000,00;', 'R$ 6.000.000,00.'], gab: 3, com: '3.000 ÷ 0,005 = <b>600.000</b>.', ex: ['Dividiu por 5%, e não por 0,5%.', 'Usou a taxa de 2% ao mês.', 'Paga só dez anos de bolsa, sem juros.', '', 'Dividiu por 0,05%, e não por 0,5%.'] },
    { id: 'rr-fgv06', b: 'FGV', tipo: 'ME', s: 'ant', d: 3, k: 'rr-c5', pg: '-ckck', q: 'Uma loja anuncia: compre hoje e pague em duas parcelas mensais de R$ 2.662,00, a primeira daqui a dois meses. A taxa é de 10% ao mês, em juros compostos. O preço à vista é de:',
      alt: ['R$ 4.200,00;', 'R$ 4.620,00;', 'R$ 4.840,00;', 'R$ 5.082,00;', 'R$ 5.324,00.'], gab: 0, com: '2.662 ÷ 1,21 + 2.662 ÷ 1,331 = 2.200 + 2.000 = <b>4.200</b>.', ex: ['', 'É o valor sem carência, com a primeira parcela em um mês.', 'Trouxe a soma por um mês só.', 'É o valor se a primeira parcela fosse no ato.', 'Somou as parcelas, sem trazê-las para hoje.'] },
    { id: 'rr-fgv07', b: 'FGV', tipo: 'ME', s: 'fut', d: 2, k: 'rr-c6', pg: 'kk-kk', q: 'Rui deposita R$ 1.000,00 no fim de cada ano, em aplicação que rende 10% ao ano. Imediatamente após o terceiro depósito, o saldo é de:',
      alt: ['R$ 3.000,00;', 'R$ 3.300,00;', 'R$ 3.310,00;', 'R$ 3.641,00;', 'R$ 3.993,00.'], gab: 2, com: '1.210 + 1.100 + 1.000 = <b>3.310</b>.', ex: ['Somou os depósitos, sem juros.', 'Aplicou 10% uma vez sobre o total.', '', 'É o saldo um ano depois do terceiro depósito.', 'Fez todos os depósitos renderem três anos.'] },
    { id: 'rr-fcc01', b: 'FCC', tipo: 'ME', s: 'equ', d: 1, k: 'rr-c1', pg: 'xx-xx', q: 'Dois capitais com vencimentos diferentes são equivalentes, a certa taxa, quando',
      alt: ['têm o mesmo valor nominal.', 'vencem no mesmo ano.', 'têm valores iguais em uma mesma data de comparação.', 'a soma deles é igual ao dobro do menor.', 'rendem juros simples.'], gab: 2, com: 'O que se compara é o valor na <b>mesma data</b>.', ex: ['Com datas diferentes, o mesmo nominal tem valores atuais diferentes.', 'O vencimento próximo não garante equivalência.', '', 'Isso só diz que os nominais são iguais.', 'O regime de juros não define a equivalência.'] },
    { id: 'rr-fcc02', b: 'FCC', tipo: 'ME', s: 'equ', d: 2, k: 'rr-c1', pg: 'kkc-k', q: 'Um título de R$ 4.000,00, que vence em um mês, será trocado por outro que vence em três meses. A taxa é de 10% ao mês, em juros compostos. O valor do novo título é',
      alt: ['R$ 3.305,79.', 'R$ 4.400,00.', 'R$ 4.800,00.', 'R$ 4.840,00.', 'R$ 5.324,00.'], gab: 3, com: 'São <b>dois</b> meses de diferença: 4.000 × 1,21 = 4.840.', ex: ['Dividiu por 1,21, em vez de multiplicar.', 'Corrigiu por um mês só.', 'Usou juros simples.', '', 'Corrigiu por três meses, e não por dois.'] },
    { id: 'rr-fcc03', b: 'FCC', tipo: 'ME', s: 'pos', d: 2, k: 'rr-c3', pg: 'kkk-k', q: 'Um financiamento de R$ 17.000,00 será pago em 10 parcelas mensais iguais, a primeira em um mês. O fator de valor atual da série é 8,5. O valor da parcela é',
      alt: ['R$ 1.545,45.', 'R$ 1.700,00.', 'R$ 1.870,00.', 'R$ 2.000,00.', 'R$ 144.500,00.'], gab: 3, com: 'Parcela = financiado ÷ fator: 17.000 ÷ 8,5 = <b>2.000</b>.', ex: ['Dividiu por 11.', 'Dividiu por 10, sem juros.', 'Somou 10% à parcela sem juros.', '', 'Multiplicou pelo fator, em vez de dividir.'] },
    { id: 'rr-fcc04', b: 'FCC', tipo: 'ME', s: 'ant', d: 2, k: 'rr-c4', pg: '-cccc', q: 'A série de pagamentos iguais em que a primeira parcela é paga no ato da contratação chama-se renda',
      alt: ['antecipada.', 'diferida.', 'perpétua.', 'postecipada.', 'variável.'], gab: 0, com: 'O valor atual dela é o da postecipada <b>× (1 + i)</b>.', ex: ['', 'Há um período de carência.', 'É a que não tem fim.', 'A primeira parcela vence no fim do primeiro período.', 'É a que tem parcelas de valores diferentes.'] },
    { id: 'rr-fcc05', b: 'FCC', tipo: 'ME', s: 'fut', d: 2, k: 'rr-c6', pg: 'ck-kk', q: 'Uma pessoa quer ter R$ 6.620,00 imediatamente após o último de três depósitos anuais iguais. A aplicação rende 10% ao ano. Cada depósito deve ser de',
      alt: ['R$ 1.818,18.', 'R$ 1.986,00.', 'R$ 2.000,00.', 'R$ 2.200,00.', 'R$ 2.206,67.'], gab: 2, com: 'O fator é 1,21 + 1,10 + 1 = <b>3,31</b>. 6.620 ÷ 3,31 = <b>2.000</b>.', ex: ['É o depósito se o saldo fosse visto um ano após o último.', 'Tomou 30% do total.', '', 'É o valor do segundo depósito com um ano de juros.', 'Dividiu por 3, sem juros.'] },
    { id: 'rr-fcc06', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'rr-c7', pg: 'kk-kk', q: 'Uma renda perpétua postecipada de R$ 900,00 por mês tem valor atual de R$ 60.000,00. A taxa mensal de juros é de',
      alt: ['0,15%.', '1%.', '1,5%.', '15%.', '18%.'], gab: 2, com: '900 ÷ 60.000 = 0,015 = <b>1,5%</b>.', ex: ['Errou a vírgula: a parcela seria de R$ 90,00.', 'A parcela seria de R$ 600,00.', '', 'Errou a vírgula: a parcela seria de R$ 9.000,00.', 'É a taxa de um ano, em juros simples.'] },
    { id: 'rr-fcc07', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'rr-c9', pg: 'xc-kk', q: 'Um imóvel pagará aluguel anual para sempre. O primeiro, de R$ 1.200,00, vence em um ano, e os seguintes crescem 2% ao ano. À taxa de 8% ao ano, o valor atual é',
      alt: ['R$ 12.000,00.', 'R$ 15.000,00.', 'R$ 20.000,00.', 'R$ 21.600,00.', 'R$ 60.000,00.'], gab: 2, com: '1.200 ÷ (0,08 − 0,02) = 1.200 ÷ 0,06 = <b>20.000</b>.', ex: ['Somou as taxas, em vez de subtrair.', 'Ignorou o crescimento.', '', 'Levou o valor certo para um ano depois.', 'Dividiu só pelo crescimento.'] },
    { id: 'rr-fcc08', b: 'FCC', tipo: 'ME', s: 'per', d: 3, k: 'rr-c8', pg: 'kkc-k', q: 'Uma renda perpétua paga R$ 2.000,00 por mês, com a primeira parcela no ato. À taxa de 1% ao mês, o valor atual é',
      alt: ['R$ 20.200,00.', 'R$ 198.000,00.', 'R$ 200.000,00.', 'R$ 202.000,00.', 'R$ 220.000,00.'], gab: 3, com: '2.000 ÷ 0,01 + 2.000 = <b>202.000</b>.', ex: ['Usou a taxa de 10% e somou 1% do resultado.', 'Subtraiu a parcela do ato, em vez de somar.', 'É o valor da perpétua postecipada.', '', 'Somou dez parcelas, e não uma.'] }
  ]
});

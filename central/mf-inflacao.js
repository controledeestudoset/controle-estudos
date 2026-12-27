/* Central de Estudos — Matemática Financeira › Taxa real e inflação. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-inflacao', revisado: '2026-12-26',
  fontes: 'Fórmulas consagradas da matemática financeira; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🎈 As três taxas', ini: 'o banco paga 10%, mas os preços subiram 10%. Você tem mais dinheiro e compra a mesma coisa: não ganhou nada de verdade.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Taxa</th><th>O que mede</th></tr></thead><tbody>
      <tr><td><b>Aparente</b></td><td>Quanto o <b>dinheiro</b> cresceu</td></tr>
      <tr><td><b>Inflação</b></td><td>Quanto os <b>preços</b> subiram</td></tr>
      <tr><td><b>Real</b></td><td>Quanto o <b>poder de compra</b> cresceu</td></tr></tbody></table></div>
      <p><b>(1 + aparente) = (1 + real) × (1 + inflação)</b></p>
      <p><b>Exemplo:</b> real de 4% e inflação de 5%. 1,04 × 1,05 = 1,092. Aparente: <b>9,2%</b>.</p>` },
    { t: '🔬 Achar a taxa real', ini: 'não dá para só subtrair. É preciso dividir um fator pelo outro.', h: `
      <p><b>1 + real = (1 + aparente) ÷ (1 + inflação)</b></p>
      <p><b>Exemplo:</b> aparente de 21% e inflação de 10%. 1,21 ÷ 1,10 = 1,10. Real: <b>10%</b>, e não 11%.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Se a aparente for…</th><th>A real será…</th></tr></thead><tbody>
      <tr><td><b>Maior</b> que a inflação</td><td><b>Positiva</b></td></tr>
      <tr><td><b>Igual</b> à inflação</td><td><b>Zero</b></td></tr>
      <tr><td><b>Menor</b> que a inflação</td><td><b>Negativa</b></td></tr></tbody></table></div>` },
    { t: '📚 Inflação acumulada', ini: 'a inflação do segundo mês cai sobre preços que já subiram. Por isso, multiplica-se em vez de somar.', h: `
      <p><b>Multiplique os fatores</b> e tire 1 no fim.</p>
      <p><b>Exemplo:</b> 10% e depois 20%. 1,10 × 1,20 = 1,32. Acumulada: <b>32%</b>, e não 30%.</p>
      <p><b>Queda de preços</b> (deflação) tem fator <b>menor que 1</b>: −20% vira 0,80.</p>
      <p><b>Cuidado:</b> +25% e depois −20% dá 1,25 × 0,80 = 1. Os preços voltam ao início.</p>` },
    { t: '🛒 Perda do poder de compra', ini: 'se os preços dobram, o mesmo salário compra metade. A inflação foi de 100%, mas a perda foi de 50%.', h: `
      <p><b>Perda = 1 − 1 ÷ (1 + inflação)</b></p>
      <p><b>Exemplo:</b> inflação de 25%. 1 ÷ 1,25 = 0,80. O dinheiro compra 80% do que comprava. Perda: <b>20%</b>.</p>
      <p><b>Para repor a perda,</b> o reajuste deve ser igual à <b>inflação</b>, e não à perda. Perdeu 20%? Precisa de <b>25%</b>.</p>` },
    { t: '🧾 Valores de datas diferentes', ini: 'para comparar o salário de hoje com o do ano passado, é preciso trazer os dois para os mesmos preços.', h: `
      <ul><li><b>Corrigir</b> (levar para a frente): <b>multiplique</b> por (1 + inflação).</li>
      <li><b>Deflacionar</b> (trazer para trás): <b>divida</b> por (1 + inflação).</li></ul>
      <p><b>Exemplo:</b> R$ 13.200 hoje, com inflação de 10%, valem R$ 13.200 ÷ 1,10 = <b>R$ 12.000</b> a preços de um ano atrás.</p>
      <p><b>Reajuste com ganho real:</b> multiplique a inflação e o ganho. Inflação de 25% e ganho real de 2%: 1,25 × 1,02 = 1,275. Reajuste: <b>27,5%</b>.</p>` }
  ],
  bizus: ['Aparente é o dinheiro; real é o que ele compra.', 'Taxa real: divida, não subtraia.', 'Inflação se acumula multiplicando.', 'Perdeu 20%? Precisa de 25%.', 'Para a frente, multiplica; para trás, divide.'],
  jogos: [
    { id: 'ir-j1', tipo: 'liga', t: 'Qual taxa?', op: ['Aparente', 'Inflação', 'Real'], itens: [
      { q: 'Quanto o saldo da aplicação cresceu', r: 0, e: 'Mede o dinheiro.' }, { q: 'Quanto os preços subiram', r: 1, e: 'Mede os preços.' }, { q: 'Quanto a pessoa pode comprar a mais', r: 2, e: 'Mede o poder de compra.' }] },
    { id: 'ir-j2', tipo: 'separa', t: 'A taxa real é positiva ou negativa?', op: ['Positiva', 'Negativa'], itens: [
      { q: 'Rendeu 12%, com inflação de 5%', r: 0, e: 'Rendeu mais que a inflação.' }, { q: 'Rendeu 6%, com inflação de 9%', r: 1, e: 'Rendeu menos que a inflação.' }] },
    { id: 'ir-j3', tipo: 'separa', t: 'Inflação de 10% e depois de 10%. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A acumulada é de 21%', r: 0, e: '1,1 × 1,1 = 1,21.' }, { q: 'A acumulada é de 20%', r: 1, e: 'As taxas não se somam.' }] },
    { id: 'ir-j4', tipo: 'separa', t: 'Os preços dobraram. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A perda do poder de compra foi de 50%', r: 0, e: '1 ÷ 2 = 0,5.' }, { q: 'Um reajuste de 50% repõe a perda', r: 1, e: 'É preciso reajuste de 100%.' }] },
    { id: 'ir-j5', tipo: 'liga', t: 'O que fazer?', op: ['Multiplicar', 'Dividir'], itens: [
      { q: 'Levar um preço antigo para hoje', r: 0, e: 'É corrigir pela inflação.' }, { q: 'Trazer um valor de hoje para preços antigos', r: 1, e: 'É deflacionar.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['con', 'As três taxas'], ['rea', 'Cálculo da taxa real'], ['acu', 'Inflação acumulada'], ['per', 'Poder de compra'], ['cor', 'Correção e deflação']],
  tec: [],
  cards: [
    { id: 'ir-c1', f: 'Como ligar aparente, real e inflação?', v: '(1 + aparente) =<br><b>(1 + real) × (1 + inflação)</b>' },
    { id: 'ir-c2', f: 'Como achar a taxa real?', v: '<b>Divida</b> os fatores:<br>(1 + aparente) ÷ (1 + inflação)' },
    { id: 'ir-c3', f: 'Real = aparente − inflação?', v: '<b>Não.</b><br>É só uma aproximação.' },
    { id: 'ir-c4', f: 'Como acumular a inflação?', v: '<b>Multiplique</b> os fatores' },
    { id: 'ir-c5', f: 'Inflação de 25%: qual a perda do poder de compra?', v: '1 ÷ 1,25 = 0,80<br>Perda de <b>20%</b>' },
    { id: 'ir-c6', f: 'Como deflacionar um valor?', v: '<b>Divida</b> por (1 + inflação)' },
    { id: 'ir-c7', f: 'Quando a taxa real é negativa?', v: 'Quando a aparente é <b>menor</b> que a inflação' },
    { id: 'ir-c8', f: 'Que reajuste repõe a perda?', v: 'O igual à <b>inflação</b>, e não à perda' },
    { id: 'ir-c9', f: 'Aparente igual à inflação: qual a real?', v: '<b>Zero</b>' }
  ],
  questoes: [
    { id: 'ir-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 1, k: 'ir-c9', q: 'Se a taxa aparente de uma aplicação for igual à inflação do período, a taxa real de juros será nula.', gab: 'C', com: 'Os fatores são iguais: a divisão dá <b>1</b>, e o ganho real é zero.' },
    { id: 'ir-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'ir-c1', q: 'Com inflação de 5% e taxa real de 4% no período, a taxa aparente é de 9,2%.', gab: 'C', com: '1,05 × 1,04 = <b>1,092</b>.' },
    { id: 'ir-ce03', b: 'Cebraspe', tipo: 'CE', s: 'rea', d: 2, k: 'ir-c3', pg: 'k', q: 'Uma aplicação rendeu 32% em um período com inflação de 10%. A taxa real de juros foi de 22%.', gab: 'E', x: ['22%', '20%'], com: '<b>O correto seria:</b> divide-se, em vez de subtrair: 1,32 ÷ 1,10 = <b>1,20</b>.' },
    { id: 'ir-ce04', b: 'Cebraspe', tipo: 'CE', s: 'rea', d: 3, k: 'ir-c7', q: 'Se um investimento rendeu 8% em um ano com inflação de 12,5%, o investidor teve perda real de 4%.', gab: 'C', com: '1,08 ÷ 1,125 = <b>0,96</b>. O poder de compra caiu 4%.' },
    { id: 'ir-ce05', b: 'Cebraspe', tipo: 'CE', s: 'acu', d: 2, k: 'ir-c4', pg: 'k', q: 'Se a inflação foi de 10% em um ano e de 5% no ano seguinte, a inflação acumulada nos dois anos foi de 15%.', gab: 'E', x: ['15%', '15,5%'], com: '<b>O correto seria:</b> as taxas não se somam: 1,10 × 1,05 = <b>1,155</b>.' },
    { id: 'ir-ce06', b: 'Cebraspe', tipo: 'CE', s: 'acu', d: 3, k: 'ir-c4', q: 'Se um índice de preços subiu 25% em um mês e caiu 20% no mês seguinte, a variação acumulada foi nula.', gab: 'C', com: '1,25 × 0,80 = <b>1</b>. A queda incide sobre o valor já aumentado.' },
    { id: 'ir-ce07', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 2, k: 'ir-c5', pg: 'c', q: 'Um salário mantido sem reajuste em período com inflação de 25% perde 25% do seu poder de compra.', gab: 'E', x: ['perde 25%', 'perde 20%'], com: '<b>O correto seria:</b> 1 ÷ 1,25 = 0,80. Ele compra 80% do que comprava: a perda é de <b>20%</b>.' },
    { id: 'ir-ce08', b: 'Cebraspe', tipo: 'CE', s: 'per', d: 3, k: 'ir-c8', pg: 'c', q: 'Para recompor uma perda de 20% do poder de compra, o reajuste salarial deve ser de 20%.', gab: 'E', x: ['deve ser de 20%', 'deve ser de 25%'], com: '<b>O correto seria:</b> 1 ÷ 0,80 = <b>1,25</b>. O reajuste deve ser igual à inflação do período.' },
    { id: 'ir-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'ir-c6', q: 'Se a inflação de um ano foi de 10%, R$ 13.200,00 no fim desse ano equivalem a R$ 12.000,00 a preços do início do ano.', gab: 'C', com: 'Para deflacionar, divide-se: 13.200 ÷ 1,10 = <b>12.000</b>.' },
    { id: 'ir-fgv01', b: 'FGV', tipo: 'ME', s: 'rea', d: 2, k: 'ir-c2', pg: '-kckk', q: 'Marta aplicou suas economias e obteve rendimento de 26% em um ano. A inflação do ano foi de 5%. A taxa real de juros obtida por Marta foi de:',
      alt: ['20%;', '21%;', '26%;', '31%;', '32,3%.'], gab: 0, com: '1,26 ÷ 1,05 = <b>1,20</b>.', ex: ['', 'Subtraiu a inflação, em vez de dividir os fatores.', 'É a taxa aparente.', 'Somou a inflação ao rendimento.', 'Multiplicou os fatores.'] },
    { id: 'ir-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'ir-c1', pg: 'ckck-', q: 'Um investidor aplica R$ 50.000,00 e quer ganho real de 8% em um período com inflação de 25%. O montante a ser obtido no fim do período é de:',
      alt: ['R$ 54.000,00;', 'R$ 58.500,00;', 'R$ 62.500,00;', 'R$ 66.500,00;', 'R$ 67.500,00.'], gab: 4, com: '50.000 × 1,08 × 1,25 = <b>67.500</b>. A taxa aparente é de 35%.', ex: ['Ignorou a inflação.', 'Subtraiu as taxas: 25% − 8% = 17%.', 'Só repõe a inflação, sem ganho real.', 'Somou as taxas: 8% + 25% = 33%.', ''] },
    { id: 'ir-fgv03', b: 'FGV', tipo: 'ME', s: 'acu', d: 2, k: 'ir-c4', pg: 'kkk-k', q: 'Em um país, a inflação foi de 10% em janeiro, 10% em fevereiro e 20% em março. A inflação acumulada no trimestre foi de:',
      alt: ['32%;', '40%;', '41%;', '45,2%;', '72,8%.'], gab: 3, com: '1,10 × 1,10 × 1,20 = <b>1,452</b>.', ex: ['Deixou um dos meses de 10% de fora.', 'Somou as três taxas.', 'Acumulou os dois primeiros meses e somou o terceiro.', '', 'Aplicou 20% nos três meses.'] },
    { id: 'ir-fgv04', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ir-c8', pg: 'k-kkk', q: 'Os salários de uma categoria ficaram dois anos sem reajuste. A inflação foi de 20% no primeiro ano e de 25% no segundo. No fim, houve reajuste único de 35%. Em relação ao início, o poder de compra do salário teve:',
      alt: ['perda de 15%;', 'perda de 10%;', 'perda de 6,9%, aproximadamente;', 'ganho de 8%;', 'ganho de 12,5%.'], gab: 1, com: 'Inflação: 1,20 × 1,25 = <b>1,50</b>. Salário: 1,35. 1,35 ÷ 1,50 = <b>0,90</b>.', ex: ['Subtraiu 35% de 50%.', '', 'Somou as inflações: 1,35 ÷ 1,45.', 'Usou só a inflação do segundo ano.', 'Usou só a inflação do primeiro ano.'] },
    { id: 'ir-fgv05', b: 'FGV', tipo: 'ME', s: 'per', d: 2, k: 'ir-c5', pg: 'k-kck', q: 'Em um período, os preços subiram 60%. Uma quantia guardada em dinheiro, sem render, perdeu, do seu poder de compra:',
      alt: ['30%;', '37,5%;', '40%;', '60%;', '62,5%.'], gab: 1, com: '1 ÷ 1,60 = 0,625. Sobram 62,5%: a perda é de <b>37,5%</b>.', ex: ['É a metade da inflação, sem base na conta.', '', 'É o que falta para 100%, e não a perda.', 'É a inflação, e não a perda.', 'É o que sobrou, e não o que se perdeu.'] },
    { id: 'ir-fgv06', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ir-c6', pg: 'k-kck', q: 'Um credor emprestou R$ 20.000,00 e recebeu R$ 27.300,00 um ano depois. A inflação do ano foi de 5%. O valor recebido, a preços da data do empréstimo, e a taxa real de juros foram, respectivamente:',
      alt: ['R$ 25.935,00 e 29,675%;', 'R$ 26.000,00 e 30%;', 'R$ 26.300,00 e 31,5%;', 'R$ 27.300,00 e 36,5%;', 'R$ 28.665,00 e 43,325%.'], gab: 1, com: '27.300 ÷ 1,05 = <b>26.000</b>. 26.000 ÷ 20.000 = 1,30: taxa real de <b>30%</b>.', ex: ['Tirou 5% de R$ 27.300,00, em vez de dividir por 1,05.', '', 'Tirou 5% de R$ 20.000,00, em vez de dividir por 1,05.', 'Ignorou a inflação: é a taxa aparente.', 'Multiplicou por 1,05, em vez de dividir.'] },
    { id: 'ir-fgv07', b: 'FGV', tipo: 'ME', s: 'rea', d: 2, k: 'ir-c7', pg: 'kkkc-', q: 'Uma aplicação rendeu 14% em um ano no qual os preços subiram 20%. A taxa real de juros foi:',
      alt: ['negativa de 6%;', 'nula;', 'positiva de 5,3%, aproximadamente;', 'positiva de 14%;', 'negativa de 5%.'], gab: 4, com: '1,14 ÷ 1,20 = <b>0,95</b>. O investidor perdeu poder de compra.', ex: ['Subtraiu as taxas.', 'Só seria nula se o rendimento fosse de 20%.', 'Inverteu a divisão.', 'É a taxa aparente.', ''] },
    { id: 'ir-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'ir-c1', pg: 'xx-ii', q: 'Sendo i a taxa aparente, r a taxa real e j a inflação do mesmo período, é correto afirmar que',
      alt: ['i = r + j.', 'i = r × j.', '(1 + i) = (1 + r) × (1 + j).', '(1 + r) = (1 + i) × (1 + j).', '(1 + j) = (1 + i) × (1 + r).'], gab: 2, com: 'O fator aparente é o <b>produto</b> dos outros dois.', ex: ['A soma é só uma aproximação.', 'Multiplicam-se os fatores, e não as taxas.', '', 'A taxa real sai de uma divisão.', 'A inflação sai de uma divisão.'] },
    { id: 'ir-fcc02', b: 'FCC', tipo: 'ME', s: 'rea', d: 2, k: 'ir-c2', pg: 'k-kkk', q: 'Uma aplicação teve rendimento aparente de 15,5% em um período com inflação de 10%. A taxa real de juros no período foi de',
      alt: ['1,55%.', '5%.', '5,5%.', '25,5%.', '27,05%.'], gab: 1, com: '1,155 ÷ 1,10 = <b>1,05</b>.', ex: ['Dividiu 15,5 por 10.', '', 'Subtraiu as taxas.', 'Somou as taxas.', 'Multiplicou os fatores.'] },
    { id: 'ir-fcc03', b: 'FCC', tipo: 'ME', s: 'acu', d: 2, k: 'ir-c4', pg: 'kkk-k', q: 'Os preços subiram 8% no primeiro semestre e 5% no segundo. A inflação do ano foi de',
      alt: ['2,9%.', '6,5%.', '13%.', '13,4%.', '40%.'], gab: 3, com: '1,08 × 1,05 = <b>1,134</b>.', ex: ['Dividiu os fatores, em vez de multiplicar.', 'É a média das taxas.', 'Somou as taxas.', '', 'Multiplicou 8 por 5.'] },
    { id: 'ir-fcc04', b: 'FCC', tipo: 'ME', s: 'acu', d: 3, k: 'ir-c4', pg: 'k-kkk', q: 'A inflação de um ano foi de 44%. Se a taxa foi a mesma nos dois semestres, a inflação de cada semestre foi de',
      alt: ['10%.', '20%.', '21%.', '22%.', '88%.'], gab: 1, com: 'Procura-se o fator que, ao quadrado, dá 1,44: <b>1,20</b>.', ex: ['1,10 × 1,10 = 1,21.', '', '1,21 × 1,21 = 1,4641, e não 1,44.', 'Dividiu 44% por 2.', 'Dobrou a taxa anual.'] },
    { id: 'ir-fcc05', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'ir-c6', pg: 'kk-kk', q: 'Um servidor recebe hoje R$ 6.600,00. A inflação dos últimos doze meses foi de 10%. A preços de um ano atrás, esse salário equivale a',
      alt: ['R$ 5.500,00.', 'R$ 5.940,00.', 'R$ 6.000,00.', 'R$ 6.600,00.', 'R$ 7.260,00.'], gab: 2, com: '6.600 ÷ 1,10 = <b>6.000</b>.', ex: ['Dividiu por 1,20.', 'Tirou 10% de 6.600, em vez de dividir por 1,10.', '', 'Não ajustou o valor.', 'Multiplicou por 1,10.'] },
    { id: 'ir-fcc06', b: 'FCC', tipo: 'ME', s: 'cor', d: 3, k: 'ir-c8', pg: 'kkkk-', q: 'Em um período com inflação de 25%, uma categoria negocia aumento real de 2%. O reajuste deve ser de',
      alt: ['22,5%.', '23%.', '25%.', '27%.', '27,5%.'], gab: 4, com: '1,25 × 1,02 = <b>1,275</b>.', ex: ['Dividiu 1,25 por 1,02, em vez de multiplicar.', 'Subtraiu o ganho real da inflação.', 'Só repõe a inflação.', 'Somou as taxas.', ''] },
    { id: 'ir-fcc07', b: 'FCC', tipo: 'ME', s: 'per', d: 2, k: 'ir-c5', pg: 'kc-kk', q: 'O poder de compra de uma quantia caiu 50% em um período. A inflação desse período foi de',
      alt: ['25%.', '50%.', '100%.', '150%.', '200%.'], gab: 2, com: '1 ÷ 0,50 = 2. Os preços <b>dobraram</b>: inflação de 100%.', ex: ['Inflação de 25% causa perda de 20%.', 'É a perda, e não a inflação.', '', 'Causaria perda de 60%.', 'O fator é 2, e a inflação, 100%.'] },
    { id: 'ir-fcc08', b: 'FCC', tipo: 'ME', s: 'rea', d: 2, k: 'ir-c7', pg: '-xxxx', q: 'A taxa real de juros de uma aplicação é negativa quando',
      alt: ['a taxa aparente é menor do que a inflação.', 'há inflação no período.', 'a taxa aparente é menor do que 1%.', 'a taxa aparente é igual à inflação.', 'há deflação e rendimento positivo.'], gab: 0, com: 'O dinheiro cresceu <b>menos</b> do que os preços.', ex: ['', 'Com rendimento maior que a inflação, a real é positiva.', 'O que importa é a comparação com a inflação.', 'Nesse caso, a taxa real é zero.', 'Nesse caso, a taxa real é positiva.'] }
  ]
});

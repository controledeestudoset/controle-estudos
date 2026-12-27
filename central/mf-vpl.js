/* Central de Estudos — Matemática Financeira › VPL, TIR e payback. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'mf-vpl', revisado: '2026-12-26',
  fontes: 'Critérios consagrados de análise de investimentos; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '🧭 A ideia: vale a pena?', ini: 'você põe dinheiro hoje e recebe depois. Para saber se compensa, traga tudo para hoje e compare.', h: `
      <p><b>Taxa mínima de atratividade (TMA):</b> o menor rendimento que o investidor aceita. É com ela que se trazem os valores para hoje.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Critério</th><th>Pergunta que responde</th></tr></thead><tbody>
      <tr><td><b>VPL</b></td><td>Quanto <b>dinheiro</b> ganho, em valor de hoje?</td></tr>
      <tr><td><b>TIR</b></td><td>Qual a <b>taxa</b> de rendimento do projeto?</td></tr>
      <tr><td><b>Payback</b></td><td>Em quanto <b>tempo</b> recupero o dinheiro?</td></tr></tbody></table></div>` },
    { t: '💰 VPL: valor presente líquido', ini: 'some o que vai entrar, em valores de hoje, e tire o que você investiu.', h: `
      <p><b>VPL = entradas trazidas para hoje − investimento</b></p>
      <p><b>Exemplo:</b> investe R$ 10.000 e recebe R$ 5.500 em 1 ano e R$ 7.260 em 2 anos. TMA de 10%.</p>
      <p>5.500 ÷ 1,10 + 7.260 ÷ 1,21 = 5.000 + 6.000 = 11.000. VPL = <b>R$ 1.000</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>VPL</th><th>Decisão</th></tr></thead><tbody>
      <tr><td><b>Positivo</b></td><td>Aceitar: rende <b>mais</b> que a TMA</td></tr>
      <tr><td><b>Zero</b></td><td>Tanto faz: rende <b>exatamente</b> a TMA</td></tr>
      <tr><td><b>Negativo</b></td><td>Rejeitar: rende <b>menos</b> que a TMA</td></tr></tbody></table></div>
      <p>No projeto comum, quanto <b>maior a taxa</b>, <b>menor o VPL</b>.</p>` },
    { t: '🎯 TIR: taxa interna de retorno', ini: 'é a taxa que faz o projeto empatar: o que entra vale, hoje, o mesmo que o que saiu.', h: `
      <p><b>TIR</b> = a taxa que torna o <b>VPL igual a zero</b>.</p>
      <p><b>Exemplo:</b> investe R$ 10.000 e recebe só R$ 14.400, em 2 anos. 14.400 ÷ 10.000 = 1,44 = 1,20². TIR: <b>20% ao ano</b>.</p>
      <ul><li><b>TIR > TMA:</b> aceitar.</li><li><b>TIR < TMA:</b> rejeitar.</li></ul>
      <p><b>Na prova:</b> com várias entradas, <b>teste as alternativas</b>. A certa zera o VPL.</p>
      <p><b>Cuidado:</b> se o sinal do fluxo muda <b>mais de uma vez</b> (sai, entra, sai), pode haver <b>mais de uma TIR</b>.</p>` },
    { t: '⏳ Payback', ini: 'vá somando o que entra, até recuperar o que gastou. O tempo que levou é o payback.', h: `
      <p><b>Exemplo:</b> investe R$ 30.000 e recebe R$ 12.000, R$ 10.000 e R$ 16.000. Após 2 anos, voltaram 22.000. Faltam 8.000 dos 16.000 do 3º ano: <b>2,5 anos</b>.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Payback</th><th>Usa</th></tr></thead><tbody>
      <tr><td><b>Simples</b></td><td>Valores <b>sem</b> desconto</td></tr>
      <tr><td><b>Descontado</b></td><td>Valores <b>trazidos para hoje</b></td></tr></tbody></table></div>
      <p>O <b>descontado</b> demora <b>mais</b>, pois as entradas valem menos hoje.</p>
      <p><b>Limite:</b> o payback <b>ignora</b> o que entra <b>depois</b> da recuperação.</p>` },
    { t: '⚖️ Escolher entre projetos', ini: 'se só dá para fazer um, escolha o que deixa mais dinheiro, e não o que tem a maior porcentagem.', h: `
      <ul><li><b>Independentes</b>, sem limite de dinheiro: aceite <b>todos</b> os de VPL positivo.</li>
      <li><b>Excludentes</b> (só cabe um): escolha o de <b>maior VPL</b>.</li></ul>
      <p><b>VPL e TIR podem discordar.</b> TMA de 10%, tudo recebido em 1 ano:</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Projeto</th><th>Investe</th><th>Recebe</th><th>TIR</th><th>VPL</th></tr></thead><tbody>
      <tr><td>P</td><td>2.000</td><td>2.640</td><td><b>32%</b></td><td>400</td></tr>
      <tr><td>G</td><td>20.000</td><td>24.200</td><td>21%</td><td><b>2.000</b></td></tr></tbody></table></div>
      <p>Só cabe um? Fique com o <b>G</b>.</p>
      <p><b>Índice de lucratividade</b> = entradas trazidas para hoje ÷ investimento. <b>Maior que 1</b>: aceitar.</p>` }
  ],
  bizus: ['VPL é dinheiro, TIR é taxa, payback é tempo.', 'VPL zero não é ganho zero: é empate com a TMA.', 'TIR é a taxa que zera o VPL.', 'Payback não olha o que vem depois.', 'Só cabe um? Maior VPL.'],
  jogos: [
    { id: 'vp-j1', tipo: 'liga', t: 'Qual critério responde?', op: ['VPL', 'TIR', 'Payback'], itens: [
      { q: 'Em quanto tempo recupero o dinheiro?', r: 2, e: 'Mede tempo.' }, { q: 'Quanto ganho, em valor de hoje?', r: 0, e: 'Mede dinheiro.' }, { q: 'Qual a taxa de rendimento do projeto?', r: 1, e: 'Mede taxa.' }] },
    { id: 'vp-j2', tipo: 'separa', t: 'Aceitar ou rejeitar o projeto?', op: ['Aceitar', 'Rejeitar'], itens: [
      { q: 'VPL de R$ 300 positivos', r: 0, e: 'Rende mais que a TMA.' }, { q: 'VPL de R$ 200 negativos', r: 1, e: 'Rende menos que a TMA.' }] },
    { id: 'vp-j3', tipo: 'separa', t: 'Investe R$ 100 e recebe R$ 130 em 1 ano. Certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'A TIR é de 30%', r: 0, e: '130 ÷ 100 = 1,30.' }, { q: 'Com TMA de 40%, o projeto é bom', r: 1, e: 'A TIR é menor que a TMA.' }] },
    { id: 'vp-j4', tipo: 'separa', t: 'Sobre o payback, certo ou errado?', op: ['Certo', 'Errado'], itens: [
      { q: 'O descontado demora mais que o simples', r: 0, e: 'As entradas valem menos hoje.' }, { q: 'Ele considera tudo o que entra até o fim do projeto', r: 1, e: 'Ele para na recuperação.' }] },
    { id: 'vp-j5', tipo: 'separa', t: 'Só cabe um projeto. Qual escolher?', op: ['Projeto A', 'Projeto B'], itens: [
      { q: 'A: VPL de 500 e TIR de 15%. B: VPL de 200 e TIR de 30%', r: 0, e: 'Vale o maior VPL.' }, { q: 'A: VPL de 100. B: VPL de 900', r: 1, e: 'Vale o maior VPL.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['con', 'TMA e interpretação'], ['vpl', 'Cálculo do VPL'], ['tir', 'TIR'], ['pay', 'Payback'], ['esc', 'Escolha entre projetos']],
  tec: [],
  cards: [
    { id: 'vp-c1', f: 'Como calcular o VPL?', v: 'Entradas trazidas para hoje <b>− investimento</b>' },
    { id: 'vp-c2', f: 'O que significa VPL zero?', v: 'O projeto rende <b>exatamente a TMA</b>' },
    { id: 'vp-c3', f: 'A taxa sobe. E o VPL?', v: '<b>Cai</b>, no projeto comum' },
    { id: 'vp-c4', f: 'O que é a TIR?', v: 'A taxa que <b>zera o VPL</b>' },
    { id: 'vp-c5', f: 'TIR maior que a TMA?', v: '<b>Aceitar</b> o projeto' },
    { id: 'vp-c6', f: 'O que o payback simples ignora?', v: '• O valor do dinheiro no <b>tempo</b><br>• O que entra <b>depois</b> da recuperação' },
    { id: 'vp-c7', f: 'Payback simples × descontado?', v: 'O descontado usa valores de <b>hoje</b> e demora mais' },
    { id: 'vp-c8', f: 'Só cabe um projeto. Qual?', v: 'O de <b>maior VPL</b>' },
    { id: 'vp-c9', f: 'Índice de lucratividade?', v: 'Entradas trazidas para hoje <b>÷ investimento</b>' },
    { id: 'vp-c10', f: 'O que é a TMA?', v: 'O <b>menor</b> rendimento que o investidor aceita' }
  ],
  questoes: [
    { id: 'vp-ce01', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 2, k: 'vp-c10', q: 'Se o valor presente líquido de um projeto, calculado à taxa mínima de atratividade, for positivo, o projeto renderá mais do que essa taxa.', gab: 'C', com: 'Sobra valor <b>depois</b> de remunerar o dinheiro pela taxa mínima.' },
    { id: 'vp-ce02', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'vp-c2', pg: 'c', q: 'O valor presente líquido nulo indica que o projeto não gera rendimento algum.', gab: 'E', x: ['não gera rendimento algum', 'rende exatamente a taxa usada no desconto'], com: '<b>O correto seria:</b> com VPL zero, o projeto rende <b>exatamente a TMA</b>. Ele empata com a alternativa, mas tem rendimento.' },
    { id: 'vp-ce03', b: 'Cebraspe', tipo: 'CE', s: 'vpl', d: 2, k: 'vp-c1', q: 'À taxa de 10% ao ano, um investimento de R$ 10.000,00 que gere R$ 5.500,00 em um ano e R$ 7.260,00 em dois anos tem valor presente líquido de R$ 1.000,00.', gab: 'C', com: '5.500 ÷ 1,10 + 7.260 ÷ 1,21 = 5.000 + 6.000. 11.000 − 10.000 = <b>1.000</b>.' },
    { id: 'vp-ce04', b: 'Cebraspe', tipo: 'CE', s: 'vpl', d: 3, k: 'vp-c3', pg: 'i', q: 'Em projeto com um desembolso inicial seguido só de entradas, o aumento da taxa de desconto eleva o valor presente líquido.', gab: 'E', x: ['eleva', 'reduz'], com: '<b>O correto seria:</b> quanto maior a taxa, <b>menor</b> o valor de hoje das entradas. O investimento inicial não muda.' },
    { id: 'vp-ce05', b: 'Cebraspe', tipo: 'CE', s: 'tir', d: 2, k: 'vp-c4', q: 'A taxa interna de retorno é a taxa de desconto que torna nulo o valor presente líquido de um projeto.', gab: 'C', com: 'Nessa taxa, as entradas valem, hoje, o <b>mesmo</b> que o investimento.' },
    { id: 'vp-ce06', b: 'Cebraspe', tipo: 'CE', s: 'tir', d: 3, k: 'vp-c4', pg: 'k', q: 'Um investimento de R$ 10.000,00 que gere uma única entrada, de R$ 14.400,00, em dois anos tem taxa interna de retorno de 22% ao ano.', gab: 'E', x: ['22%', '20%'], com: '<b>O correto seria:</b> 14.400 ÷ 10.000 = 1,44 = 1,20². Dividir 44% por 2 ignora os juros compostos.' },
    { id: 'vp-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pay', d: 2, k: 'vp-c6', pg: 'c', q: 'O payback simples considera o valor do dinheiro no tempo ao calcular o prazo de recuperação do investimento.', gab: 'E', x: ['considera', 'ignora'], com: '<b>O correto seria:</b> quem considera é o payback <b>descontado</b>, que traz as entradas para hoje.' },
    { id: 'vp-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pay', d: 3, k: 'vp-c7', q: 'Em projeto com um desembolso inicial seguido só de entradas, e taxa positiva, o payback descontado é maior do que o simples.', gab: 'C', com: 'Trazidas para hoje, as entradas valem menos: a recuperação <b>demora mais</b>.' },
    { id: 'vp-ce09', b: 'Cebraspe', tipo: 'CE', s: 'esc', d: 3, k: 'vp-c8', pg: 'x', q: 'Entre dois projetos mutuamente excludentes, o de maior taxa interna de retorno sempre tem o maior valor presente líquido.', gab: 'E', x: ['sempre', 'nem sempre'], com: '<b>O correto seria:</b> os critérios podem discordar, por exemplo, quando os investimentos têm <b>tamanhos diferentes</b>.' },
    { id: 'vp-fgv01', b: 'FGV', tipo: 'ME', s: 'vpl', d: 2, k: 'vp-c1', pg: 'k-kkk', q: 'Uma empresa estuda investir R$ 20.000,00. O projeto renderá R$ 11.000,00 em um ano e R$ 14.520,00 em dois anos. A taxa mínima de atratividade é de 10% ao ano. O valor presente líquido é de:',
      alt: ['R$ 1.090,91;', 'R$ 2.000,00;', 'R$ 3.200,00;', 'R$ 5.520,00;', 'R$ 22.000,00.'], gab: 1, com: '11.000 ÷ 1,10 + 14.520 ÷ 1,21 = 10.000 + 12.000 = 22.000. 22.000 − 20.000 = <b>2.000</b>.', ex: ['Trouxe todas as entradas por dois anos.', '', 'Trouxe todas as entradas por um ano só.', 'Somou as entradas, sem trazê-las para hoje.', 'Esqueceu de subtrair o investimento.'] },
    { id: 'vp-fgv02', b: 'FGV', tipo: 'ME', s: 'tir', d: 3, k: 'vp-c4', pg: 'kk-kk', q: 'Um equipamento custa R$ 4.200,00 e gera duas entradas anuais de R$ 2.420,00, a primeira em um ano. A taxa interna de retorno é de:',
      alt: ['5% ao ano;', '7,6% ao ano;', '10% ao ano;', '15,2% ao ano;', '20% ao ano.'], gab: 2, com: 'A 10%: 2.420 ÷ 1,10 + 2.420 ÷ 1,21 = 2.200 + 2.000 = <b>4.200</b>. O VPL é zero.', ex: ['Nessa taxa, o VPL ainda é positivo: cerca de R$ 300,00.', 'Dividiu o ganho total pelo investimento e, depois, por 2.', '', 'Dividiu o ganho total pelo investimento.', 'Nessa taxa, o VPL é negativo: cerca de R$ 503,00.'] },
    { id: 'vp-fgv03', b: 'FGV', tipo: 'ME', s: 'pay', d: 2, k: 'vp-c6', pg: 'k-kkk', q: 'Um projeto exige R$ 30.000,00 e gera, nos quatro anos seguintes, R$ 12.000,00, R$ 10.000,00, R$ 16.000,00 e R$ 9.000,00, distribuídos por igual em cada ano. O payback simples é de:',
      alt: ['2 anos;', '2,5 anos;', '2,55 anos, aproximadamente;', '3 anos;', '4 anos.'], gab: 1, com: 'Em 2 anos, voltam 22.000. Faltam 8.000 dos 16.000 do terceiro ano: 0,5. Total: <b>2,5 anos</b>.', ex: ['Ainda faltam R$ 8.000,00.', '', 'Dividiu pela média das entradas.', 'Contou o terceiro ano inteiro.', 'É a duração do projeto.'] },
    { id: 'vp-fgv04', b: 'FGV', tipo: 'ME', s: 'pay', d: 3, k: 'vp-c7', pg: 'ckk-k', q: 'Um projeto exige R$ 10.000,00 e gera R$ 5.500,00, R$ 4.840,00 e R$ 5.324,00 nos três anos seguintes. A taxa é de 10% ao ano. Trate as entradas descontadas de cada ano como distribuídas por igual. O payback descontado é de:',
      alt: ['1,93 ano, aproximadamente;', '2 anos;', '2,19 anos, aproximadamente;', '2,25 anos;', '3 anos.'], gab: 3, com: 'Valores de hoje: 5.000, 4.000 e 4.000. Em 2 anos, 9.000. Faltam 1.000 de 4.000: <b>2,25 anos</b>.', ex: ['É o payback simples.', 'Em valores de hoje, ainda faltam R$ 1.000,00.', 'Não trouxe para hoje a entrada do terceiro ano.', '', 'Contou o terceiro ano inteiro.'] },
    { id: 'vp-fgv05', b: 'FGV', tipo: 'ME', s: 'esc', d: 3, k: 'vp-c8', pg: 'c-xkx', q: 'Só um projeto pode ser feito. O A exige R$ 1.000,00 e devolve R$ 1.430,00 em um ano. O B exige R$ 10.000,00 e devolve R$ 12.100,00 em um ano. A taxa mínima é de 10% ao ano, e há dinheiro para qualquer um. A escolha correta é:',
      alt: ['A, pois sua TIR, de 43%, é maior;', 'B, pois seu VPL, de R$ 1.000,00, é maior;', 'A, pois exige menos dinheiro;', 'B, pois sua TIR, de 21%, é maior;', 'nenhum, pois as TIR são diferentes.'], gab: 1, com: 'VPL de A: 1.430 ÷ 1,10 − 1.000 = 300. VPL de B: 12.100 ÷ 1,10 − 10.000 = <b>1.000</b>.', ex: ['Entre excludentes, decide o maior VPL.', '', 'Há dinheiro para qualquer um deles.', 'A TIR de B é menor que a de A.', 'Os dois rendem mais que a taxa mínima.'] },
    { id: 'vp-fgv06', b: 'FGV', tipo: 'ME', s: 'con', d: 2, k: 'vp-c5', pg: 'ciix-', q: 'Um analista calculou, à taxa mínima de 12% ao ano, VPL negativo de R$ 500,00 para um projeto com um investimento inicial e entradas posteriores. A conclusão correta é que o projeto:',
      alt: ['não recupera, em valores nominais, o que foi investido;', 'deve ser aceito, pois a perda é pequena;', 'tem TIR maior que 12% ao ano;', 'tem TIR igual a zero;', 'deve ser rejeitado, pois rende menos que 12% ao ano.'], gab: 4, com: 'VPL negativo mostra rendimento <b>abaixo</b> da taxa mínima, e não necessariamente prejuízo.', ex: ['Pode recuperar, mas com rendimento menor que 12%.', 'VPL negativo leva à rejeição.', 'Com VPL negativo, a TIR é menor que a taxa usada.', 'O VPL negativo a 12% não permite essa conclusão.', ''] },
    { id: 'vp-fgv07', b: 'FGV', tipo: 'ME', s: 'vpl', d: 3, k: 'vp-c1', pg: 'kk-kk', q: 'Um investimento de R$ 50.000,00 gera R$ 6.000,00 no fim de cada ano, para sempre. A taxa mínima de atratividade é de 10% ao ano. O valor presente líquido é de:',
      alt: ['R$ 1.000,00;', 'R$ 9.090,91;', 'R$ 10.000,00;', 'R$ 16.000,00;', 'R$ 60.000,00.'], gab: 2, com: 'Renda perpétua: 6.000 ÷ 0,10 = 60.000. 60.000 − 50.000 = <b>10.000</b>.', ex: ['Só comparou a entrada de um ano com 10% do investimento.', 'Descontou o resultado por mais um ano.', '', 'Contou uma entrada no ato.', 'Esqueceu de subtrair o investimento.'] },
    { id: 'vp-fcc01', b: 'FCC', tipo: 'ME', s: 'con', d: 1, k: 'vp-c10', pg: 'cc-cc', q: 'O menor rendimento que um investidor aceita para aplicar seu dinheiro em um projeto denomina-se',
      alt: ['taxa interna de retorno.', 'índice de lucratividade.', 'taxa mínima de atratividade.', 'payback.', 'taxa nominal.'], gab: 2, com: 'É com ela que se calcula o <b>VPL</b> e com ela que se compara a <b>TIR</b>.', ex: ['É a taxa que zera o VPL do projeto.', 'É a divisão do valor das entradas pelo investimento.', '', 'É o prazo de recuperação.', 'É a taxa anunciada, sem ajuste da capitalização.'] },
    { id: 'vp-fcc02', b: 'FCC', tipo: 'ME', s: 'vpl', d: 2, k: 'vp-c1', pg: '-ckkk', q: 'Um investimento de R$ 8.000,00 gera uma única entrada, de R$ 12.100,00, em dois anos. À taxa de 10% ao ano, em juros compostos, o valor presente líquido é de',
      alt: ['R$ 2.000,00.', 'R$ 2.083,33.', 'R$ 3.000,00.', 'R$ 4.100,00.', 'R$ 10.000,00.'], gab: 0, com: '12.100 ÷ 1,21 = 10.000. 10.000 − 8.000 = <b>2.000</b>.', ex: ['', 'Usou juros simples.', 'Trouxe a entrada por um ano só.', 'Não trouxe a entrada para hoje.', 'Esqueceu de subtrair o investimento.'] },
    { id: 'vp-fcc03', b: 'FCC', tipo: 'ME', s: 'tir', d: 2, k: 'vp-c4', pg: 'kkk-k', q: 'Um investimento de R$ 25.000,00 devolve R$ 29.000,00 depois de um ano. A taxa interna de retorno é de',
      alt: ['4%.', '8%.', '13,8%.', '16%.', '116%.'], gab: 3, com: '29.000 ÷ 25.000 = <b>1,16</b>.', ex: ['Confundiu a taxa com o ganho de R$ 4.000,00.', 'É a metade da taxa certa.', 'Dividiu o ganho por 29.000.', '', 'Esqueceu de tirar 1 do fator.'] },
    { id: 'vp-fcc04', b: 'FCC', tipo: 'ME', s: 'tir', d: 3, k: 'vp-c5', pg: '-xxxi', q: 'Em projeto com um desembolso inicial seguido só de entradas, se a taxa mínima de atratividade for menor do que a taxa interna de retorno, o valor presente líquido será',
      alt: ['positivo.', 'nulo.', 'igual ao investimento.', 'impossível de saber.', 'negativo.'], gab: 0, com: 'O VPL é zero na TIR. Com taxa <b>menor</b>, ele sobe.', ex: ['', 'Isso ocorre quando as duas são iguais.', 'Não há essa relação.', 'O sinal decorre da comparação entre as taxas.', 'Isso ocorre quando a taxa mínima supera a TIR.'] },
    { id: 'vp-fcc05', b: 'FCC', tipo: 'ME', s: 'pay', d: 2, k: 'vp-c6', pg: 'k-kkk', q: 'Um equipamento de R$ 18.000,00 gera economia de R$ 4.500,00 por ano. O payback simples é de',
      alt: ['3 anos.', '4 anos.', '4,5 anos.', '5 anos.', '8 anos.'], gab: 1, com: '18.000 ÷ 4.500 = <b>4</b>.', ex: ['Terão voltado só R$ 13.500,00.', '', 'Confundiu o prazo com o valor de R$ 4.500,00.', 'Terão voltado R$ 22.500,00.', 'É o dobro do prazo certo.'] },
    { id: 'vp-fcc06', b: 'FCC', tipo: 'ME', s: 'pay', d: 2, k: 'vp-c6', pg: 'xxx-x', q: 'É limitação do payback simples',
      alt: ['exigir o cálculo da taxa interna de retorno.', 'depender da taxa mínima de atratividade.', 'não indicar prazo algum.', 'desprezar as entradas posteriores à recuperação do investimento.', 'só servir a projetos com entradas iguais.'], gab: 3, com: 'Um projeto pode se pagar cedo e render <b>pouco</b> depois, e o payback não mostra isso.', ex: ['Ele não usa a TIR.', 'O simples não usa taxa.', 'O prazo é justamente o que ele indica.', '', 'As entradas podem ser diferentes.'] },
    { id: 'vp-fcc07', b: 'FCC', tipo: 'ME', s: 'esc', d: 3, k: 'vp-c9', pg: 'kki-k', q: 'Um projeto exige R$ 36.000,00, e suas entradas, trazidas para hoje, somam R$ 45.000,00. O índice de lucratividade é de',
      alt: ['0,20.', '0,25.', '0,80.', '1,25.', '2,25.'], gab: 3, com: '45.000 ÷ 36.000 = <b>1,25</b>. Como é maior que 1, o projeto é viável.', ex: ['Dividiu o VPL pelo valor das entradas.', 'Dividiu o VPL pelo investimento.', 'Inverteu a divisão.', '', 'Somou 1 ao índice.'] },
    { id: 'vp-fcc08', b: 'FCC', tipo: 'ME', s: 'esc', d: 2, k: 'vp-c8', pg: 'x-xxx', q: 'Uma empresa, sem limite de recursos, avalia três projetos independentes. Os VPL são de R$ 4.000,00 (X), R$ 1.000,00 negativos (Y) e R$ 2.500,00 (Z). Ela deve realizar',
      alt: ['apenas X.', 'apenas X e Z.', 'X, Y e Z, pois a soma é positiva.', 'apenas Z.', 'apenas Y.'], gab: 1, com: 'Sem limite de recursos e com projetos independentes, aceitam-se <b>todos</b> os de VPL positivo.', ex: ['Escolher só o maior vale para projetos excludentes.', '', 'O Y reduz o ganho total.', 'O X também tem VPL positivo.', 'É o único que deve ser rejeitado.'] }
  ]
});

/* Central de Estudos — Estatística › Distribuições conjuntas. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-conjuntas', revisado: '2026-12-27',
  fontes: 'Fórmulas de distribuição conjunta, covariância e correlação em resumo nosso, conferidas em material de estudo; dados e contas próprios',
  resumo: [
    { t: '🧩 Tabela conjunta e marginais', ini: 'às vezes olhamos duas variáveis ao mesmo tempo. A tabela conjunta mostra a chance de cada par.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>Y = 0</th><th>Y = 1</th><th>Total</th></tr></thead><tbody>
      <tr><td><b>X = 0</b></td><td>0,3</td><td>0,2</td><td><b>0,5</b></td></tr>
      <tr><td><b>X = 1</b></td><td>0,1</td><td>0,4</td><td><b>0,5</b></td></tr>
      <tr><td><b>Total</b></td><td><b>0,4</b></td><td><b>0,6</b></td><td><b>1</b></td></tr></tbody></table></div>
      <ul><li><b>Conjunta:</b> as células de dentro. P(X = 1 e Y = 1) = <b>0,4</b>.</li><li><b>Marginal:</b> os <b>totais</b>, na margem. P(Y = 1) = 0,2 + 0,4 = <b>0,6</b>.</li></ul>
      <p><b>Todas as células somam 1.</b></p>
      <p><b>Marginal de X:</b> some sobre <b>todos os valores de Y</b>.</p>` },
    { t: '🔍 Condicional', ini: 'na condicional, já sabemos o valor de uma variável. Por isso, só uma linha ou coluna interessa.', h: `
      <p><b>Condicional = conjunta ÷ marginal</b> do que já se sabe.</p>
      <p><b>Exemplo, na tabela do primeiro bloco:</b> sabendo que X = 1, qual é a chance de Y = 1?</p>
      <ul><li>Conjunta: 0,4.</li><li>Marginal de X = 1: 0,5.</li><li>0,4 ÷ 0,5 = <b>0,8</b>.</li></ul>
      <p><b>Esperança condicional:</b> é a média de Y usando só as chances <b>condicionais</b>.</p>
      <p>No exemplo: 0 × 0,2 + 1 × 0,8 = <b>0,8</b>.</p>` },
    { t: '🤝 Independência', ini: 'duas variáveis são independentes quando saber o valor de uma não ajuda a prever a outra.', h: `
      <p><b>Conjunta = marginal × marginal</b>, em <b>todas</b> as células.</p>
      <p><b>Teste, na tabela do primeiro bloco:</b></p>
      <ul><li>P(X = 1) × P(Y = 1) = 0,5 × 0,6 = 0,3.</li><li>A célula conjunta vale 0,4.</li><li>São diferentes: as variáveis <b>não são</b> independentes.</li></ul>
      <p><b>Basta uma célula falhar</b> para não haver independência.</p>` },
    { t: '↗️ Covariância', ini: 'a covariância mostra se duas variáveis andam para o mesmo lado ou para lados opostos.', h: `
      <p><b>Cov(X, Y) = E(XY) − E(X) × E(Y)</b></p>
      <p><b>Leia assim:</b> média do produto <b>menos</b> o produto das médias.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sinal</th><th>Sentido</th></tr></thead><tbody>
      <tr><td><b>Positiva</b></td><td>Tendem a subir <b>juntas</b></td></tr>
      <tr><td><b>Negativa</b></td><td>Uma sobe, e a outra tende a <b>cair</b></td></tr>
      <tr><td><b>Zero</b></td><td>Sem relação <b>linear</b></td></tr></tbody></table></div>
      <p><b>Exemplo, na mesma tabela:</b> E(XY) = 0,4. Então, 0,4 − 0,5 × 0,6 = <b>0,1</b>.</p>
      <p><b>Cuidado com a mão única:</b> independentes têm covariância <b>zero</b>. Mas covariância zero <b>não prova</b> independência.</p>
      <p><b>Constantes:</b> Cov(aX, bY) = <b>a × b</b> × Cov(X, Y). Somar constante não muda nada.</p>` },
    { t: '📈 Correlação e variância da soma', ini: 'a correlação é a covariância em uma escala fixa. Assim, dá para dizer se a relação é forte ou fraca.', h: `
      <p><b>Correlação = Cov(X, Y) ÷ (desvio de X × desvio de Y)</b></p>
      <ul><li>Vai de <b>−1 a 1</b> e não tem unidade.</li><li><b>1 ou −1:</b> todos os pontos em uma <b>reta</b>, que sobe ou que desce.</li><li>Trocar metros por centímetros <b>não muda</b> a correlação.</li></ul>
      <p><b>Variância da soma e da diferença:</b></p>
      <ul><li>V(X + Y) = V(X) + V(Y) <b>+ 2</b> × Cov.</li><li>V(X − Y) = V(X) + V(Y) <b>− 2</b> × Cov.</li></ul>
      <p><b>Se forem independentes,</b> a covariância é zero. Nos dois casos, basta <b>somar</b> as variâncias.</p>` }
  ],
  bizus: ['Marginal está na margem: é o total.', 'Condicional: célula dividida pelo total.', 'Independentes: a célula é o produto dos totais.', 'Média do produto menos produto das médias.', 'Correlação nunca passa de 1.'],
  jogos: [
    { id: 'ws-j1', tipo: 'liga', t: 'Conjunta ou marginal?', op: ['Conjunta', 'Marginal'], itens: [
      { q: 'P(X = 1 e Y = 0)', r: 0, e: 'Fala das duas variáveis.' }, { q: 'P(X = 1)', r: 1, e: 'Fala de uma só: é o total.' }] },
    { id: 'ws-j2', tipo: 'liga', t: 'A conjunta é 0,2. Quanto vale a condicional?', op: ['0,4', '0,8'], itens: [
      { q: 'A marginal do que se sabe é 0,5', r: 0, e: '0,2 ÷ 0,5.' }, { q: 'A marginal do que se sabe é 0,25', r: 1, e: '0,2 ÷ 0,25.' }] },
    { id: 'ws-j3', tipo: 'liga', t: 'As marginais são 0,5 e 0,4. É independente?', op: ['Pode ser', 'Não é'], itens: [
      { q: 'A célula vale 0,2', r: 0, e: 'É o produto. Falta testar as outras células.' }, { q: 'A célula vale 0,3', r: 1, e: 'O produto seria 0,2.' }] },
    { id: 'ws-j4', tipo: 'liga', t: 'Qual é o sinal esperado da covariância?', op: ['Positivo', 'Negativo'], itens: [
      { q: 'Horas de estudo e nota', r: 0, e: 'Tendem a subir juntas.' }, { q: 'Preço e quantidade procurada', r: 1, e: 'Uma sobe, e a outra tende a cair.' }] },
    { id: 'ws-j5', tipo: 'liga', t: 'O que indica a correlação?', op: ['Reta que sobe', 'Reta que desce', 'Sem relação linear'], itens: [
      { q: '1', r: 0, e: 'Todos os pontos na reta crescente.' }, { q: '−1', r: 1, e: 'Todos os pontos na reta decrescente.' }, { q: '0', r: 2, e: 'Ainda pode haver outra relação.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['tab', 'Tabela conjunta e marginais'], ['con', 'Condicional'], ['ind', 'Independência'], ['cov', 'Covariância'], ['cor', 'Correlação e variância da soma']],
  tec: [],
  cards: [
    { id: 'ws-c1', f: 'Quanto somam as células da tabela conjunta?', v: '<b>1</b>' },
    { id: 'ws-c2', f: 'O que é a probabilidade marginal?', v: 'O <b>total</b> da linha ou da coluna' },
    { id: 'ws-c3', f: 'Como calcular a condicional?', v: 'Conjunta <b>÷</b> marginal do que se sabe' },
    { id: 'ws-c4', f: 'Como testar a independência?', v: 'Conjunta = marginal <b>×</b> marginal<br>Em <b>todas</b> as células' },
    { id: 'ws-c5', f: 'Como calcular a covariância?', v: 'E(XY) <b>−</b> E(X) × E(Y)' },
    { id: 'ws-c6', f: 'Covariância zero prova independência?', v: '<b>Não</b><br>Só o contrário é verdade' },
    { id: 'ws-c7', f: 'Cov(aX, bY)?', v: '<b>a × b</b> × Cov(X, Y)' },
    { id: 'ws-c8', f: 'Como calcular a correlação?', v: 'Covariância ÷ <b>produto dos desvios</b>' },
    { id: 'ws-c9', f: 'O que diz a correlação?', v: '• Vai de <b>−1 a 1</b><br>• Sinal: o sentido<br>• Perto de 1 ou −1: <b>forte</b>' },
    { id: 'ws-c10', f: 'V(X + Y) e V(X − Y)?', v: 'Some as variâncias<br>• Soma: <b>+ 2 Cov</b><br>• Diferença: <b>− 2 Cov</b>' },
    { id: 'ws-c11', f: 'Mudar a unidade altera a correlação?', v: '<b>Não</b>' },
    { id: 'ws-c12', f: 'O que é esperança condicional?', v: 'Média com as chances <b>condicionais</b>' }
  ],
  questoes: [
    { id: 'ws-ce01', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 2, k: 'ws-c1', q: 'Em uma distribuição conjunta de duas variáveis discretas, a soma das probabilidades de todos os pares de valores é igual a 1.', gab: 'C', com: 'Um dos pares <b>certamente</b> ocorre.' },
    { id: 'ws-ce02', b: 'Cebraspe', tipo: 'CE', s: 'tab', d: 3, k: 'ws-c2', pg: 't', q: 'A probabilidade marginal de um valor de X é obtida multiplicando as probabilidades conjuntas desse valor com todos os valores de Y.', gab: 'E', x: ['multiplicando', 'somando'], com: '<b>O correto seria:</b> a marginal é o <b>total</b> da linha ou da coluna.' },
    { id: 'ws-ce03', b: 'Cebraspe', tipo: 'CE', s: 'con', d: 3, k: 'ws-c3', q: 'Se P(X = 1 e Y = 1) = 0,12 e P(Y = 1) = 0,4, então a probabilidade de X = 1, dado que Y = 1, é igual a 0,3.', gab: 'C', com: '0,12 ÷ 0,4 = <b>0,3</b>.' },
    { id: 'ws-ce04', b: 'Cebraspe', tipo: 'CE', s: 'ind', d: 2, k: 'ws-c4', q: 'Se X e Y são independentes, P(X = 2) = 0,5 e P(Y = 3) = 0,4, então P(X = 2 e Y = 3) = 0,2.', gab: 'C', com: '0,5 × 0,4 = <b>0,2</b>.' },
    { id: 'ws-ce05', b: 'Cebraspe', tipo: 'CE', s: 'cov', d: 3, k: 'ws-c6', pg: 'i', q: 'Covariância igual a zero garante que duas variáveis sejam independentes.', gab: 'E', x: ['garante', 'não garante'], com: '<b>O correto seria:</b> pode haver uma relação que <b>não é linear</b>. O contrário é que vale: independentes têm covariância zero.' },
    { id: 'ws-ce06', b: 'Cebraspe', tipo: 'CE', s: 'cov', d: 3, k: 'ws-c5', pg: 'k', q: 'Se E(X) = 2, E(Y) = 5 e E(XY) = 13, a covariância entre X e Y é igual a 6.', gab: 'E', x: ['6', '3'], com: '<b>O correto seria:</b> a conta é 13 − 2 × 5. O resultado 6 vem de <b>somar</b> as médias, em vez de multiplicá-las.' },
    { id: 'ws-ce07', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 2, k: 'ws-c9', q: 'O coeficiente de correlação linear entre duas variáveis nunca é maior que 1.', gab: 'C', com: 'Ele vai de <b>−1 a 1</b>.' },
    { id: 'ws-ce08', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ws-c10', pg: 'k', q: 'Se V(X) = 4, V(Y) = 9 e a covariância entre X e Y é 2, então V(X + Y) é igual a 13.', gab: 'E', x: ['13', '17'], com: '<b>O correto seria:</b> a conta é 4 + 9 + 2 × 2. O resultado 13 <b>ignora</b> a covariância.' },
    { id: 'ws-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cor', d: 3, k: 'ws-c11', q: 'Trocar a unidade de uma variável de metros para centímetros não altera a sua correlação com outra variável.', gab: 'C', com: 'A covariância e o desvio crescem <b>na mesma proporção</b>.' },
    { id: 'ws-fgv01', b: 'FGV', tipo: 'ME', s: 'tab', d: 3, k: 'ws-c2', pg: 'kkk-k', q: 'X e Y assumem só os valores 0 e 1. Sabe-se que P(0, 0) = 0,1, P(0, 1) = 0,3, P(1, 0) = 0,2 e P(1, 1) = 0,4, com X escrito primeiro. A probabilidade de Y = 1 é:',
      alt: ['0,3;', '0,4;', '0,6;', '0,7;', '0,9.'], gab: 3, com: 'Some os pares com Y = 1: 0,3 + 0,4 = <b>0,7</b>.', ex: ['Usou só o par (0, 1).', 'Usou só o par (1, 1).', 'É a probabilidade de X = 1.', '', 'É a chance de pelo menos uma valer 1.'] },
    { id: 'ws-fgv02', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'ws-c3', pg: 'kk-kk', q: 'Em um cadastro, 30% das empresas são de grande porte. As que são de grande porte e também irregulares somam 6% do cadastro. Entre as de grande porte, a proporção de irregulares é:',
      alt: ['1,8%;', '6%;', '20%;', '24%;', '36%.'], gab: 2, com: '0,06 ÷ 0,30 = <b>20%</b>.', ex: ['Multiplicou 30% por 6%.', 'É a parcela do cadastro inteiro.', '', 'Subtraiu 6 de 30.', 'Somou 30 e 6.'] },
    { id: 'ws-fgv03', b: 'FGV', tipo: 'ME', s: 'ind', d: 3, k: 'ws-c4', pg: 'k-kkk', q: 'X e Y são independentes e assumem só os valores 0 e 1, com P(X = 1) = 0,6 e P(Y = 1) = 0,5. A probabilidade de X = 0 e Y = 1 é:',
      alt: ['0,10;', '0,20;', '0,30;', '0,50;', '0,90.'], gab: 1, com: 'P(X = 0) = 0,4. Então, 0,4 × 0,5 = <b>0,20</b>.', ex: ['Subtraiu 0,5 de 0,6.', '', 'É a chance de X = 1 e Y = 1.', 'É a chance de Y = 1.', 'Somou 0,4 e 0,5.'] },
    { id: 'ws-fgv04', b: 'FGV', tipo: 'ME', s: 'cov', d: 3, k: 'ws-c5', pg: '-kkkk', q: 'X e Y assumem só os valores 0 e 1, com P(X = 1) = 0,5, P(Y = 1) = 0,4 e P(X = 1 e Y = 1) = 0,3. A covariância entre X e Y é:',
      alt: ['0,1;', '0,2;', '0,3;', '0,5;', '0,6.'], gab: 0, com: 'E(XY) = 0,3, pois o produto só vale 1 no par (1, 1). Então, 0,3 − 0,5 × 0,4 = <b>0,1</b>.', ex: ['', 'É o produto das médias.', 'É a média do produto.', 'Somou 0,3 e 0,2.', 'É a chance de Y = 1, dado que X = 1.'] },
    { id: 'ws-fgv05', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c8', pg: 'k-kkk', q: 'Duas variáveis têm covariância 6 e desvios padrão 3 e 4. A correlação entre elas é:',
      alt: ['0,04;', '0,50;', '0,86;', '2,00;', '6,00.'], gab: 1, com: '6 ÷ (3 × 4) = 6 ÷ 12 = <b>0,50</b>.', ex: ['Dividiu pelas variâncias, 9 e 16.', '', 'Dividiu pela soma dos desvios.', 'Dividiu só por 3.', 'É a covariância.'] },
    { id: 'ws-fgv06', b: 'FGV', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c10', pg: 'k-kkk', q: 'Duas variáveis têm variâncias 10 e 6 e covariância 3. A variância da diferença entre elas é:',
      alt: ['4;', '10;', '13;', '16;', '22.'], gab: 1, com: '10 + 6 − 2 × 3 = <b>10</b>.', ex: ['Subtraiu as variâncias.', '', 'Subtraiu a covariância uma só vez.', 'Ignorou a covariância.', 'Somou, como se fosse a variância da soma.'] },
    { id: 'ws-fgv07', b: 'FGV', tipo: 'ME', s: 'con', d: 3, k: 'ws-c12', pg: 'kkk-k', q: 'Quando X = 1, a variável Y só pode valer 0 ou 2. Sabe-se que P(X = 1 e Y = 0) = 0,1 e P(X = 1 e Y = 2) = 0,3. A esperança de Y, dado que X = 1, é:',
      alt: ['0,6;', '0,75;', '1,0;', '1,5;', '2,0.'], gab: 3, com: 'P(X = 1) = 0,4. A chance de Y = 2 vira 0,3 ÷ 0,4 = 0,75. Então, 2 × 0,75 = <b>1,5</b>.', ex: ['Esqueceu de dividir por 0,4.', 'É a chance de Y = 2, e não a média.', 'Fez a média simples de 0 e 2.', '', 'É o maior valor de Y.'] },
    { id: 'ws-fcc01', b: 'FCC', tipo: 'ME', s: 'tab', d: 2, k: 'ws-c2', pg: 'c-ccc', q: 'Na tabela de uma distribuição conjunta, o total de cada linha dá a probabilidade',
      alt: ['condicional.', 'marginal.', 'conjunta.', 'acumulada.', 'nula.'], gab: 1, com: 'O nome vem da <b>margem</b> da tabela.', ex: ['Ela é uma célula dividida pelo total.', '', 'Ela está nas células de dentro.', 'Ela soma os valores até certo ponto.', 'O total só seria zero se a linha toda fosse zero.'] },
    { id: 'ws-fcc02', b: 'FCC', tipo: 'ME', s: 'ind', d: 2, k: 'ws-c4', pg: 'cccc-', q: 'Duas variáveis discretas são independentes quando, para todos os pares, a probabilidade conjunta é igual',
      alt: ['à soma das marginais.', 'à metade de cada marginal.', 'à diferença das marginais.', 'à maior das marginais.', 'ao produto das marginais.'], gab: 4, com: 'Basta <b>um</b> par falhar para não haver independência.', ex: ['A conta é de multiplicar.', 'A conta usa as duas.', 'A conta é de multiplicar.', 'A conta usa as duas.', ''] },
    { id: 'ws-fcc03', b: 'FCC', tipo: 'ME', s: 'cov', d: 2, k: 'ws-c6', pg: 'kk-kk', q: 'Se duas variáveis são independentes, a covariância entre elas é igual a',
      alt: ['−1.', '−0,5.', '0.', '0,5.', '1.'], gab: 2, com: 'E(XY) fica igual a <b>E(X) × E(Y)</b>.', ex: ['É um valor extremo da correlação.', 'A covariância é nula nesse caso.', '', 'A covariância é nula nesse caso.', 'É um valor extremo da correlação.'] },
    { id: 'ws-fcc04', b: 'FCC', tipo: 'ME', s: 'cov', d: 3, k: 'ws-c7', pg: 'kkkk-', q: 'Se a covariância entre X e Y é 4, a covariância entre 2X e 3Y é',
      alt: ['4.', '8.', '12.', '20.', '24.'], gab: 4, com: '2 × 3 × 4 = <b>24</b>.', ex: ['Ignorou as constantes.', 'Usou só o 2.', 'Usou só o 3.', 'Somou 2 e 3 antes de multiplicar.', ''] },
    { id: 'ws-fcc05', b: 'FCC', tipo: 'ME', s: 'cor', d: 2, k: 'ws-c9', pg: '-cccc', q: 'Um coeficiente de correlação igual a −0,9 indica relação linear',
      alt: ['forte e inversa.', 'fraca e inversa.', 'forte e direta.', 'fraca e direta.', 'inexistente.'], gab: 0, com: 'O sinal dá o <b>sentido</b>; a distância do zero dá a <b>força</b>.', ex: ['', 'O valor está perto de −1.', 'O sinal é negativo.', 'O valor está perto de −1.', 'O valor seria zero.'] },
    { id: 'ws-fcc06', b: 'FCC', tipo: 'ME', s: 'cor', d: 3, k: 'ws-c10', pg: 'kk-kk', q: 'X e Y são independentes, com variâncias 5 e 7. A variância de X − Y é',
      alt: ['2.', '6.', '12.', '24.', '35.'], gab: 2, com: 'A covariância é zero, e as variâncias <b>somam</b>: 5 + 7 = 12.', ex: ['Subtraiu as variâncias.', 'Fez a média das variâncias.', '', 'Dobrou a soma.', 'Multiplicou as variâncias.'] },
    { id: 'ws-fcc07', b: 'FCC', tipo: 'ME', s: 'con', d: 3, k: 'ws-c3', pg: '-kkkk', q: 'Se P(X = 1) = 0,8 e a probabilidade de Y = 1, dado que X = 1, é 0,25, então P(X = 1 e Y = 1) é igual a',
      alt: ['0,20.', '0,25.', '0,31.', '0,55.', '0,80.'], gab: 0, com: 'Conjunta = marginal × condicional: 0,8 × 0,25 = <b>0,20</b>.', ex: ['', 'É a condicional.', 'Dividiu 0,25 por 0,8.', 'Subtraiu 0,25 de 0,8.', 'É a marginal.'] },
    { id: 'ws-fcc08', b: 'FCC', tipo: 'ME', s: 'cor', d: 1, k: 'ws-c9', pg: 'ccc-c', q: 'Quando a correlação linear é igual a 1, os pontos do gráfico',
      alt: ['formam um círculo.', 'ficam espalhados ao acaso.', 'ficam todos em uma reta decrescente.', 'ficam todos em uma reta crescente.', 'formam uma parábola.'], gab: 3, com: 'É a relação linear <b>perfeita</b> e direta.', ex: ['Não haveria reta.', 'A correlação ficaria perto de zero.', 'A correlação seria −1.', '', 'A relação não seria uma reta.'] }
  ]
});

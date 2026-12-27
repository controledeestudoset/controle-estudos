/* Central de Estudos — Estatística › Medidas de posição. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-posicao', revisado: '2026-12-26',
  fontes: 'Definições e fórmulas consagradas da estatística descritiva; exemplos e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '➗ Médias', ini: 'média é repartir tudo por igual. Se três amigos têm 2, 4 e 9 reais, juntam 15 e cada um fica com 5. As outras médias servem para casos especiais, como velocidades.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Média</th><th>Como calcular</th><th>Exemplo com 4 e 16</th></tr></thead><tbody>
      <tr><td><b>Aritmética</b></td><td>Soma ÷ quantidade</td><td>20 ÷ 2 = <b>10</b></td></tr>
      <tr><td><b>Geométrica</b></td><td>Raiz n-ésima do produto</td><td>√64 = <b>8</b></td></tr>
      <tr><td><b>Harmônica</b></td><td>Quantidade ÷ soma dos inversos</td><td>2 ÷ (1/4 + 1/16) = <b>6,4</b></td></tr></tbody></table></div>
      <p><b>Ordem</b> (valores positivos): aritmética ≥ geométrica ≥ harmônica. São iguais só se <b>todos os valores forem iguais</b>.</p>
      <p><b>Ponderada:</b> soma de (valor × peso) ÷ <b>soma dos pesos</b>. É a que se usa com frequências e para juntar grupos de tamanhos diferentes.</p>` },
    { t: '🔧 Propriedades da média', ini: 'se todos ganham 5 pontos a mais, a média também sobe 5. Se todas as notas dobram, a média dobra. A média acompanha o que você faz com todos os dados.', h: `
      <ul><li><b>Somar k</b> a todos os valores: a média aumenta <b>k</b>.</li>
      <li><b>Multiplicar todos por k:</b> a média fica multiplicada por <b>k</b>.</li>
      <li>A <b>soma dos desvios</b> em relação à média é <b>zero</b>.</li>
      <li>A <b>soma dos quadrados dos desvios</b> é <b>mínima</b> quando medida em relação à média.</li>
      <li>É <b>sensível a valores extremos</b>.</li></ul>
      <p><b>Truque que resolve muita questão:</b> total = média × quantidade.</p>` },
    { t: '🎯 Mediana', ini: 'é o valor que fica no meio da fila, com os dados em ordem. Metade está antes e metade depois. Por isso um valor absurdo na ponta quase não a afeta.', h: `
      <p><b>Primeiro ordene os dados.</b> Depois:</p>
      <ul><li><b>n ímpar:</b> valor da posição <b>(n + 1) ÷ 2</b>.</li><li><b>n par:</b> média dos <b>dois centrais</b>.</li></ul>
      <p><b>Dados em classes</b> (interpolação linear):</p>
      <p>Md = limite inferior + [(n/2 − acumulada anterior) ÷ frequência da classe] × amplitude</p>
      <p>Somar ou multiplicar todos por k muda a mediana do <b>mesmo jeito</b> que a média. Ela <b>resiste a valores extremos</b>.</p>` },
    { t: '📈 Moda e forma da distribuição', ini: 'moda é o valor que mais aparece. Comparando moda, mediana e média, dá para saber para que lado a distribuição se estica.', h: `
      <ul><li>Pode haver <b>nenhuma, uma ou várias</b> modas.</li><li>É a única que serve para dados <b>qualitativos nominais</b>, como cor ou marca.</li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Distribuição unimodal</th><th>Ordem típica</th></tr></thead><tbody>
      <tr><td><b>Simétrica</b></td><td>média = mediana = moda</td></tr>
      <tr><td><b>Assimétrica à direita</b> (positiva)</td><td>moda &lt; mediana &lt; <b>média</b></td></tr>
      <tr><td><b>Assimétrica à esquerda</b> (negativa)</td><td><b>média</b> &lt; mediana &lt; moda</td></tr></tbody></table></div>
      <p><b>Relação empírica de Pearson:</b> moda ≈ 3 × mediana − 2 × média.</p>` },
    { t: '📏 Quartis, decis e percentis', ini: 'são cortes na fila ordenada. A mediana corta ao meio; os quartis cortam em quatro partes; os percentis, em cem.', h: `
      <ul><li><b>Q1</b> deixa 25% dos dados até ele; <b>Q2</b>, 50%; <b>Q3</b>, 75%.</li>
      <li><b>Mediana = Q2 = D5 = P50.</b></li>
      <li><b>Q1 = P25</b> e <b>Q3 = P75</b>.</li>
      <li>São <b>3 quartis</b>, <b>9 decis</b> e <b>99 percentis</b>: um corte a menos que o número de partes.</li></ul>
      <p><b>Intervalo interquartílico:</b> Q3 − Q1, que contém cerca de <b>50%</b> centrais dos dados.</p>` }
  ],
  bizus: ['A ≥ G ≥ H: a ordem das médias é a do alfabeto, da maior para a menor.', 'Mexeu em todos, a média mexe igual.', 'Mediana sem ordenar é erro na certa.', 'A média corre atrás da cauda.', 'Q2, D5 e P50 são a mesma coisa: a mediana.'],
  jogos: [
    { id: 'ep-j1', tipo: 'liga', t: 'Qual média usar?', op: ['Aritmética', 'Ponderada', 'Harmônica'], itens: [
      { q: 'Velocidade média em ida e volta pela mesma distância', r: 2, e: 'Distâncias iguais: média harmônica das velocidades.' },
      { q: 'Notas com pesos diferentes', r: 1, e: 'Cada nota conta conforme o peso.' },
      { q: 'Repartir igualmente o total entre todos', r: 0, e: 'Soma dividida pela quantidade.' },
      { q: 'Média geral de duas turmas de tamanhos diferentes', r: 1, e: 'O peso é o número de alunos.' }] },
    { id: 'ep-j2', tipo: 'separa', t: 'A média é 10. Qual é a nova média?', op: ['13', '30', '10'], itens: [
      { q: 'Somou 3 a todos os valores', r: 0, e: '10 + 3.' }, { q: 'Multiplicou todos por 3', r: 1, e: '10 × 3.' }, { q: 'Incluiu um novo valor igual a 10', r: 2, e: 'Valor igual à média não a altera.' }] },
    { id: 'ep-j3', tipo: 'liga', t: 'Qual é a mediana?', op: ['4', '5', '6'], itens: [
      { q: '9, 1, 5, 3, 7', r: 1, e: 'Em ordem: 1, 3, 5, 7, 9.' }, { q: '2, 8, 4, 100, 3', r: 0, e: 'Em ordem: 2, 3, 4, 8, 100. O 100 não interfere.' }, { q: '3, 5, 7, 9', r: 2, e: 'Média dos centrais: (5 + 7) ÷ 2.' }] },
    { id: 'ep-j4', tipo: 'caca', t: 'Ache a palavra que a banca trocou', itens: [
      { q: 'Na assimetria positiva, em regra, a média é [menor] que a mediana.', c: 'maior', e: 'A média é puxada para a cauda da direita.' },
      { q: 'Uma distribuição [assimétrica] unimodal tem média, mediana e moda iguais.', c: 'simétrica', e: 'A igualdade é própria da simetria.' },
      { q: 'A [média] é a medida adequada para dados qualitativos nominais.', c: 'moda', e: 'Não há como somar nem ordenar categorias.' }] },
    { id: 'ep-j5', tipo: 'separa', t: 'É igual à mediana?', op: ['É igual', 'Não é'], itens: [
      { q: 'Segundo quartil', r: 0, e: 'Deixa 50% até ele.' }, { q: 'Quinto decil', r: 0, e: 'Cinco décimos são metade.' }, { q: 'Percentil 25', r: 1, e: 'É o primeiro quartil.' }, { q: 'Percentil 50', r: 0, e: 'Metade dos dados.' }] }
  ],
  lei: [],
  subs: [['media', 'Médias'], ['prop', 'Propriedades'], ['med', 'Mediana e quartis'], ['moda', 'Moda e forma']],
  tec: [],
  cards: [
    { id: 'ep-c1', f: 'Ordem entre as médias aritmética, geométrica e harmônica?', v: '<b>A ≥ G ≥ H</b> (valores positivos)' },
    { id: 'ep-c2', f: 'Somar k ou multiplicar por k: o que ocorre com a média?', v: '• Soma <b>k</b><br>• Multiplica por <b>k</b>' },
    { id: 'ep-c3', f: 'Quanto vale a soma dos desvios em relação à média?', v: '<b>Zero</b>' },
    { id: 'ep-c4', f: 'Primeiro passo para achar a mediana?', v: '<b>Ordenar</b> os dados.' },
    { id: 'ep-c5', f: 'Qual resiste a valores extremos: média ou mediana?', v: '<b>Mediana</b>' },
    { id: 'ep-c6', f: 'Assimetria positiva: ordem típica?', v: 'moda &lt; mediana &lt; <b>média</b>' },
    { id: 'ep-c7', f: 'Como juntar a média de grupos de tamanhos diferentes?', v: '<b>Média ponderada</b> pelo tamanho de cada grupo.' },
    { id: 'ep-c8', f: 'Ida e volta pela mesma distância: que média de velocidades?', v: '<b>Harmônica</b>' },
    { id: 'ep-c9', f: 'Atalho: total de um grupo a partir da média?', v: 'total = <b>média × quantidade</b>' },
    { id: 'ep-c10', f: 'Fórmula da mediana em classes?', v: 'Li + [(n/2 − Fac anterior) ÷ f] × h' }
  ],
  questoes: [
    { id: 'ep-ce01', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 1, k: 'ep-c9', q: 'A média aritmética dos valores 4, 6, 8 e 10 é igual a 7.', gab: 'C', com: 'Soma: 4 + 6 + 8 + 10 = 28. Média: 28 ÷ 4 = <b>7</b>.' },
    { id: 'ep-ce02', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 1, k: 'ep-c2', q: 'Se a cada valor de um conjunto de dados for somada a constante 5, a média aritmética do conjunto aumentará 5 unidades.', gab: 'C', com: 'A média acompanha a soma de uma constante a todos os valores.' },
    { id: 'ep-ce03', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 2, k: 'ep-c2', pg: 'x', q: 'Se todos os valores de um conjunto forem multiplicados por 3, a média será multiplicada por 3, mas a mediana permanecerá inalterada.', gab: 'E', x: ['mas a mediana permanecerá inalterada', 'e a mediana também será multiplicada por 3'], com: '<b>O correto seria:</b> a mediana <b>também é multiplicada por 3</b>, porque o valor central muda junto com os demais.' },
    { id: 'ep-ce04', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 1, k: 'ep-c5', pg: 'i', q: 'A mediana é mais sensível a valores extremos do que a média aritmética.', gab: 'E', x: ['mais sensível', 'menos sensível'], com: '<b>O correto seria:</b> a mediana é <b>menos</b> sensível, pois depende da posição, e não do tamanho dos valores das pontas.' },
    { id: 'ep-ce05', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 2, k: 'ep-c3', q: 'A soma dos desvios dos valores de um conjunto em relação à sua média aritmética é sempre igual a zero.', gab: 'C', com: 'Os desvios positivos e negativos se anulam. Exemplo com 2, 4 e 9 (média 5): −3 − 1 + 4 = 0.' },
    { id: 'ep-ce06', b: 'Cebraspe', tipo: 'CE', s: 'moda', d: 3, k: 'ep-c6', pg: 'i', q: 'Em uma distribuição unimodal com média 12, mediana 10 e moda 7, a assimetria é negativa, com cauda mais longa à esquerda.', gab: 'E', x: ['negativa, com cauda mais longa à esquerda', 'positiva, com cauda mais longa à direita'], com: '<b>O correto seria:</b> moda &lt; mediana &lt; média indica assimetria <b>positiva</b>, com cauda à <b>direita</b>.' },
    { id: 'ep-fgv01', b: 'FGV', tipo: 'ME', s: 'media', d: 2, k: 'ep-c7', pg: 'k-kkk', q: 'Em uma prova, os 20 candidatos da sala A tiveram média 6,0, e os 30 da sala B tiveram média 8,0. A média geral dos 50 candidatos é:',
      alt: ['7,0;', '7,2;', '7,4;', '6,8;', '7,5.'], gab: 1, com: 'Total de pontos: 20 × 6 + 30 × 8 = 120 + 240 = 360. Média: 360 ÷ 50 = <b>7,2</b>.', ex: ['Ignora que as salas têm tamanhos diferentes.', '', 'Não corresponde aos pesos 20 e 30.', 'Resulta de trocar os pesos das salas.', 'Não corresponde aos pesos 20 e 30.'] },
    { id: 'ep-fgv02', b: 'FGV', tipo: 'ME', s: 'moda', d: 2, k: 'ep-c4', pg: 'kkk-k', q: 'Considere os dados: 9, 3, 11, 2, 7, 3, 8, 5. A média, a mediana e a moda são, respectivamente:',
      alt: ['6, 5 e 3;', '6, 4,5 e 3;', '5, 6 e 3;', '6, 6 e 3;', '6, 7 e 3.'], gab: 3, com: 'Em ordem: 2, 3, 3, 5, 7, 8, 9, 11. Média: 48 ÷ 8 = <b>6</b>. Mediana: (5 + 7) ÷ 2 = <b>6</b>. Moda: <b>3</b>.', ex: ['Usa só o quarto valor, mas n é par.', 'Calcula a mediana sem ordenar: (2 + 7) ÷ 2.', 'A soma dos dados é 48, e não 40.', '', 'Usa só o quinto valor, mas n é par.'] },
    { id: 'ep-fgv03', b: 'FGV', tipo: 'ME', s: 'prop', d: 3, k: 'ep-c9', pg: 'kkkk-', q: 'A média de dez números é 12. Retirado um deles, a média dos nove restantes passa a ser 11. O número retirado é:',
      alt: ['1;', '11;', '12;', '20;', '21.'], gab: 4, com: 'Total inicial: 10 × 12 = 120. Total final: 9 × 11 = 99. Número retirado: 120 − 99 = <b>21</b>.', ex: ['É a diferença entre as médias, e não entre os totais.', 'É a nova média.', 'Retirar 12 manteria a média em 12.', 'Deixaria total 100, e não 99.', ''] },
    { id: 'ep-fcc01', b: 'FCC', tipo: 'ME', s: 'media', d: 1, k: 'ep-c7', pg: 'k-kkk', q: 'Em uma pesquisa, 2 famílias têm 1 filho, 3 famílias têm 2 filhos e 5 famílias têm 3 filhos. O número médio de filhos por família é',
      alt: ['2,0.', '2,3.', '2,5.', '3,0.', '3,3.'], gab: 1, com: '(2 × 1 + 3 × 2 + 5 × 3) ÷ 10 = 23 ÷ 10 = <b>2,3</b>.', ex: ['Faz a média de 1, 2 e 3 sem usar as frequências.', '', 'É a mediana, e não a média.', 'É a moda.', 'O total é 23, e não 33.'] },
    { id: 'ep-fcc02', b: 'FCC', tipo: 'ME', s: 'media', d: 2, k: 'ep-c8', pg: 'kk-kk', q: 'Um veículo faz um trajeto a 40 km/h e volta pelo mesmo caminho a 60 km/h. A velocidade média em todo o percurso, em km/h, é',
      alt: ['50.', '52.', '48.', '45.', '49.'], gab: 2, com: 'Distâncias iguais pedem a média <b>harmônica</b>: 2 ÷ (1/40 + 1/60) = 2 ÷ (5/120) = <b>48</b>.', ex: ['É a média aritmética, que valeria para tempos iguais.', 'Dá mais peso à velocidade maior; o tempo a 40 km/h é que é maior.', '', 'Não corresponde aos tempos do percurso.', 'É a média geométrica aproximada.'] },
    { id: 'ep-fcc03', b: 'FCC', tipo: 'ME', s: 'med', d: 3, k: 'ep-c10', pg: 'kkk-k', q: 'Uma distribuição tem as classes 0 a 10, 10 a 20 e 20 a 30, com frequências 4, 8 e 8, respectivamente. Por interpolação linear, a mediana é',
      alt: ['15,0.', '16,0.', '17,0.', '17,5.', '20,0.'], gab: 3, com: 'n/2 = 10, que cai na classe 10 a 20. Md = 10 + [(10 − 4) ÷ 8] × 10 = <b>17,5</b>.', ex: ['É só o ponto médio da classe.', 'Divide por 10, e não pela frequência 8.', 'É a média da distribuição.', '', 'É o limite superior da classe.'] },
    { id: 'ep-ce07', b: 'Cebraspe', tipo: 'CE', s: 'media', d: 2, k: 'ep-c1', q: 'A média geométrica dos valores 4 e 9 é igual a 6 e é menor que a média aritmética desses valores.', gab: 'C', com: 'Geométrica: √(4 × 9) = √36 = <b>6</b>. Aritmética: (4 + 9) ÷ 2 = <b>6,5</b>.' },
    { id: 'ep-ce08', b: 'Cebraspe', tipo: 'CE', s: 'med', d: 3, k: 'ep-c4', pg: 'k', q: 'A mediana do conjunto de valores 8, 3, 10, 5, 4 e 12 é igual a 7,5.', gab: 'E', x: ['é igual a 7,5', 'é igual a 6,5'], com: '<b>O correto seria:</b> primeiro, ordene: 3, 4, 5, 8, 10, 12. A mediana é a média dos dois do meio: (5 + 8) ÷ 2 = <b>6,5</b>. O valor 7,5 vem dos dados fora de ordem.' },
    { id: 'ep-fgv04', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'ep-c2', pg: 'kkk-k', q: 'A média de um conjunto de valores é 20. Cada valor foi multiplicado por 3 e, em seguida, somado a 4. A nova média é:',
      alt: ['24;', '27;', '60;', '64;', '72.'], gab: 3, com: 'A média acompanha as duas operações, na mesma ordem: 20 × 3 + 4 = <b>64</b>.', ex: ['Só soma 4.', 'Soma 3 e 4 à média.', 'Só multiplica por 3.', '', 'Soma antes de multiplicar: (20 + 4) × 3.'] },
    { id: 'ep-fgv05', b: 'FGV', tipo: 'ME', s: 'media', d: 3, k: 'ep-c7', pg: 'k-kkk', q: 'Em um concurso, a média geral das notas foi 7,2. As mulheres, 60% dos candidatos, tiveram média 7,6. A média dos homens foi:',
      alt: ['6,4;', '6,6;', '6,8;', '7,0;', '7,2.'], gab: 1, com: '7,2 = 0,6 × 7,6 + 0,4 × H. Então 0,4 × H = 7,2 − 4,56 = 2,64, e H = <b>6,6</b>.', ex: ['Com esse valor, a média geral seria 7,12.', '', 'Trata os dois grupos como se tivessem o mesmo tamanho.', 'Com esse valor, a média geral seria 7,36.', 'É a média geral.'] },
    { id: 'ep-fgv06', b: 'FGV', tipo: 'ME', s: 'med', d: 2, k: 'ep-c5', pg: 'ixrr-', q: 'Considere os valores 2, 3, 3, 4 e 40. Se o valor 40 for trocado por 100:',
      alt: ['a mediana aumenta e a média não se altera;', 'a média e a mediana aumentam;', 'a média e a mediana não se alteram;', 'a média e a moda aumentam;', 'a média aumenta e a mediana não se altera.'], gab: 4, com: 'A mediana olha só a posição central, que continua sendo <b>3</b>. A média usa todos os valores e aumenta.', ex: ['Está invertido.', 'O valor central continua sendo 3.', 'A soma cresce, e a média também.', 'A moda continua sendo 3.', ''] },
    { id: 'ep-fcc04', b: 'FCC', tipo: 'ME', s: 'med', d: 2, k: 'ep-c4', pg: 'k-kkk', q: 'A mediana do conjunto de valores 12, 9, 15, 7, 7 é',
      alt: ['7.', '9.', '10.', '12.', '15.'], gab: 1, com: 'Em ordem: 7, 7, 9, 12, 15. O valor central é <b>9</b>.', ex: ['É a moda.', '', 'É a média.', 'É o quarto valor depois de ordenar.', 'É o valor do meio com os dados fora de ordem.'] },
    { id: 'ep-fcc05', b: 'FCC', tipo: 'ME', s: 'prop', d: 2, k: 'ep-c3', pg: 'kk-kk', q: 'Um conjunto tem cinco valores. Os desvios de quatro deles em relação à média são −3, −1, 2 e 5. O desvio do quinto valor é',
      alt: ['zero.', 'três.', 'menos três.', 'onze.', 'menos onze.'], gab: 2, com: 'A soma dos desvios é sempre <b>zero</b>. Os quatro somam 3; logo, o quinto é <b>−3</b>.', ex: ['Zero é a soma dos cinco desvios.', 'É a soma dos quatro desvios, com o sinal trocado.', '', 'Soma os valores sem os sinais.', 'Soma os valores sem os sinais e inverte o resultado.'] },
    { id: 'ep-fcc06', b: 'FCC', tipo: 'ME', s: 'moda', d: 3, k: 'ep-c6', pg: '-iiii', q: 'Em uma distribuição unimodal com assimetria negativa, a ordem típica das medidas, da menor para a maior, é',
      alt: ['média, mediana e moda.', 'mediana, média e moda.', 'moda, mediana e média.', 'moda, média e mediana.', 'média, moda e mediana.'], gab: 0, com: 'A cauda longa fica à esquerda e puxa a <b>média</b> para baixo; a moda fica no pico, à direita.', ex: ['', 'A mediana fica entre as outras duas.', 'É a ordem da assimetria positiva.', 'A mediana fica entre as outras duas.', 'A mediana fica entre as outras duas.'] },
    { id: 'ep-fcc07', b: 'FCC', tipo: 'ME', s: 'media', d: 2, k: 'ep-c9', pg: 'kk-kk', q: 'A média de 8 valores é 15. Acrescentando-se ao conjunto o valor 24, a nova média será',
      alt: ['13,3.', '15,0.', '16,0.', '18,0.', '19,5.'], gab: 2, com: 'Soma dos 8 valores: 8 × 15 = 120. Com o novo: 144. Nova média: 144 ÷ 9 = <b>16</b>.', ex: ['Divide a soma antiga por 9 e esquece o novo valor.', 'É a média antiga.', '', 'Divide a nova soma por 8, em vez de 9.', 'Tira a média simples entre 15 e 24.'] }
  ]
});

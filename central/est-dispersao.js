/* Central de Estudos — Estatística › Medidas de dispersão. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'est-dispersao', revisado: '2026-12-26',
  fontes: 'Definições e fórmulas consagradas da estatística descritiva; dados e contas próprios, conferidos por cálculo',
  resumo: [
    { t: '↔️ Amplitude total e interquartílica', ini: 'dispersão mede o quanto os números estão espalhados. O jeito mais simples é ver a distância entre o maior e o menor.', h: `
      <ul><li><b>Amplitude total</b> = <b>maior − menor</b>. Usa só dois valores e sofre muito com extremos.</li>
      <li><b>Amplitude interquartílica</b> = <b>Q3 − Q1</b>. Mostra os <b>50% centrais</b> e quase não sofre com extremos.</li></ul>
      <p><b>Exemplo:</b> 3, 3, 7, 7 → amplitude total = 7 − 3 = <b>4</b>.</p>` },
    { t: '🎯 Variância e desvio padrão', ini: 'você mede a distância de cada número até a média. Eleva ao quadrado, para o negativo não anular o positivo, e tira a média disso.', h: `
      <ol><li>Ache a <b>média</b>.</li><li>Subtraia a média de cada valor e <b>eleve ao quadrado</b>.</li><li>Some e <b>divida</b>.</li></ol>
      <p><b>Exemplo:</b> 3, 3, 7, 7. Média 5. Quadrados: 4 + 4 + 4 + 4 = 16.</p>
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Variância</th><th>Divide por</th><th>No exemplo</th></tr></thead><tbody>
      <tr><td><b>Populacional</b></td><td><b>n</b></td><td>16 ÷ 4 = 4</td></tr>
      <tr><td><b>Amostral</b></td><td><b>n − 1</b></td><td>16 ÷ 3 ≈ 5,33</td></tr></tbody></table></div>
      <p><b>Desvio padrão</b> = <b>raiz da variância</b>. Aqui, √4 = 2. Ele volta à <b>unidade dos dados</b>; a variância fica na unidade ao quadrado.</p>
      <p>Variância <b>zero</b> significa que todos os valores são <b>iguais</b>.</p>` },
    { t: '⚡ Atalho da variância', ini: 'dá para achar a variância sem calcular distância por distância. Basta ter a média dos quadrados e o quadrado da média.', h: `
      <p><b>Variância populacional = média dos quadrados − quadrado da média</b></p>
      <p><b>Exemplo:</b> 3, 3, 7, 7.</p>
      <ul><li>Média dos quadrados: (9 + 9 + 49 + 49) ÷ 4 = <b>29</b>.</li><li>Quadrado da média: 5² = <b>25</b>.</li><li>Variância: 29 − 25 = <b>4</b>.</li></ul>
      <p>É o caminho quando a questão dá só a <b>soma dos valores</b> e a <b>soma dos quadrados</b>.</p>` },
    { t: '🔧 Somar e multiplicar os dados', ini: 'se todos ganham o mesmo bônus, a distância entre eles não muda. Se todos os salários dobram, a distância também dobra.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Medida</th><th>Somar k</th><th>Multiplicar por k</th></tr></thead><tbody>
      <tr><td><b>Média</b></td><td>+ k</td><td>× k</td></tr>
      <tr><td><b>Desvio padrão</b></td><td><b>Não muda</b></td><td>× |k|</td></tr>
      <tr><td><b>Variância</b></td><td><b>Não muda</b></td><td>× <b>k²</b></td></tr></tbody></table></div>
      <p><b>|k|</b> é k sem o sinal: o desvio padrão nunca é negativo.</p>
      <p><b>Exemplo:</b> desvio padrão 2. Se Y = 3X + 5, o desvio padrão de Y é 3 × 2 = <b>6</b>. O “+ 5” não conta.</p>` },
    { t: '📐 Coeficiente de variação', ini: 'um erro de R$ 10 é muito num lanche e pouco num carro. O coeficiente compara o espalhamento com o tamanho da média.', h: `
      <p><b>CV = desvio padrão ÷ média</b> (em geral, em %).</p>
      <ul><li><b>Não tem unidade:</b> serve para comparar grupos com médias ou unidades diferentes.</li>
      <li><b>Menor CV</b> = grupo <b>mais homogêneo</b>, em termos relativos.</li></ul>
      <p><b>Exemplo:</b> média 50 e desvio 10 → CV = <b>20%</b>. Média 200 e desvio 20 → CV = <b>10%</b>. O segundo é mais homogêneo, mesmo com desvio maior.</p>
      <p>Se todos os valores positivos sobem na mesma porcentagem, o CV <b>não muda</b>.</p>` }
  ],
  bizus: ['Interquartílica: só o miolo, sem os extremos.', 'Amostra perde um: divide por n − 1.', 'Média dos quadrados menos quadrado da média.', 'Somar não espalha; multiplicar espalha.', 'Comparou grupos diferentes? Desvio sobre média.'],
  jogos: [
    { id: 'ds-j1', tipo: 'separa', t: 'Qual amplitude?', op: ['Total', 'Interquartílica'], itens: [
      { q: 'Maior valor menos o menor', r: 0, e: 'Usa os dois extremos.' }, { q: 'Q3 menos Q1', r: 1, e: 'Usa os quartis.' }, { q: 'Quase não sofre com extremos', r: 1, e: 'Olha só os 50% centrais.' }] },
    { id: 'ds-j2', tipo: 'liga', t: 'Dados 3, 3, 7, 7. Quanto vale?', op: ['5', '4', '2'], itens: [
      { q: 'Média', r: 0, e: '20 ÷ 4.' }, { q: 'Variância populacional', r: 1, e: '16 ÷ 4.' }, { q: 'Desvio padrão populacional', r: 2, e: '√4.' }] },
    { id: 'ds-j3', tipo: 'liga', t: 'Qual a variância populacional?', op: ['4', '9', '1'], itens: [
      { q: 'Média dos quadrados 29, média 5', r: 0, e: '29 − 25.' }, { q: 'Média dos quadrados 25, média 4', r: 1, e: '25 − 16.' }, { q: 'Média dos quadrados 10, média 3', r: 2, e: '10 − 9.' }] },
    { id: 'ds-j4', tipo: 'liga', t: 'Todos os valores são multiplicados por 3. O que acontece?', op: ['× 3', '× 9', 'Não muda'], itens: [
      { q: 'Desvio padrão', r: 0, e: 'Acompanha o fator.' }, { q: 'Variância', r: 1, e: 'Fator ao quadrado.' }, { q: 'Coeficiente de variação', r: 2, e: 'Média e desvio crescem juntos.' }] },
    { id: 'ds-j5', tipo: 'liga', t: 'Qual o coeficiente de variação?', op: ['10%', '20%', '50%'], itens: [
      { q: 'Média 200, desvio 20', r: 0, e: '20 ÷ 200.' }, { q: 'Média 50, desvio 10', r: 1, e: '10 ÷ 50.' }, { q: 'Média 8, desvio 4', r: 2, e: '4 ÷ 8.' }] }
  ],
  lei: [],
  subs: [['amp', 'Amplitudes'], ['var', 'Variância e desvio padrão'], ['prop', 'Somar e multiplicar os dados'], ['cv', 'Coeficiente de variação']],
  tec: [],
  cards: [
    { id: 'ds-c1', f: 'Amplitude total × interquartílica?', v: '• Total: <b>maior − menor</b><br>• Interquartílica: <b>Q3 − Q1</b>' },
    { id: 'ds-c2', f: 'O que é o desvio padrão?', v: 'A <b>raiz da variância</b>, na unidade dos dados.' },
    { id: 'ds-c3', f: 'Variância amostral: divide por quanto?', v: 'Por <b>n − 1</b>.' },
    { id: 'ds-c4', f: 'Atalho da variância populacional?', v: '<b>Média dos quadrados − quadrado da média</b>' },
    { id: 'ds-c5', f: 'Somar k a todos os valores: o que muda?', v: 'Só a <b>média</b>.<br>Desvio e variância não mudam.' },
    { id: 'ds-c6', f: 'Multiplicar todos por k: desvio e variância?', v: '• Desvio: <b>× |k|</b><br>• Variância: <b>× k²</b>' },
    { id: 'ds-c7', f: 'Coeficiente de variação?', v: '<b>Desvio padrão ÷ média</b><br>Menor = mais homogêneo.' },
    { id: 'ds-c8', f: 'Variância zero significa o quê?', v: 'Todos os valores são <b>iguais</b>.' }
  ],
  questoes: [
    { id: 'ds-ce01', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 1, k: 'ds-c2', q: 'O desvio padrão é a raiz quadrada da variância e tem a mesma unidade de medida dos dados.', gab: 'C', com: 'A variância fica na unidade ao quadrado. A <b>raiz</b> traz a medida de volta à unidade original.' },
    { id: 'ds-ce02', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 2, k: 'ds-c5', pg: 'r', q: 'Se todos os salários de um setor receberem acréscimo fixo de R$ 500,00, o desvio padrão dos salários aumentará em R$ 500,00.', gab: 'E', x: ['aumentará em R$ 500,00', 'não se alterará'], com: '<b>O correto seria:</b> ele <b>não muda</b>. A média sobe R$ 500,00, mas a distância de cada salário até ela continua igual.' },
    { id: 'ds-ce03', b: 'Cebraspe', tipo: 'CE', s: 'prop', d: 2, k: 'ds-c6', pg: 'k', q: 'Se todos os valores de um conjunto de números distintos forem multiplicados por 3, a variância do conjunto será multiplicada por 3.', gab: 'E', x: ['será multiplicada por 3', 'será multiplicada por 9'], com: '<b>O correto seria:</b> a variância é multiplicada pelo <b>quadrado</b> do fator: 3² = <b>9</b>. Quem é multiplicado por 3 é o desvio padrão.' },
    { id: 'ds-ce04', b: 'Cebraspe', tipo: 'CE', s: 'cv', d: 2, k: 'ds-c7', q: 'Se o setor A tem média 50 e desvio padrão 10, e o setor B tem média 200 e desvio padrão 20, então os dados do setor B são, em termos relativos, mais homogêneos.', gab: 'C', com: 'CV de A: 10 ÷ 50 = 20%. CV de B: 20 ÷ 200 = <b>10%</b>. O menor CV é o do grupo mais homogêneo.' },
    { id: 'ds-ce05', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'ds-c4', q: 'Se a média aritmética de uma população é 5 e a média dos quadrados dos valores é 29, a variância populacional é igual a 4.', gab: 'C', com: 'Média dos quadrados menos quadrado da média: 29 − 5² = 29 − 25 = <b>4</b>.' },
    { id: 'ds-ce06', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 3, k: 'ds-c3', pg: 'k', q: 'A variância amostral da amostra formada pelos valores 2, 4 e 6 é igual a 8/3.', gab: 'E', x: ['igual a 8/3', 'igual a 4'], com: '<b>O correto seria:</b> a média é 4 e a soma dos quadrados dos desvios é 4 + 0 + 4 = 8. Na amostra, divide-se por n − 1: 8 ÷ 2 = <b>4</b>. O valor 8/3 é o da variância populacional.' },
    { id: 'ds-ce07', b: 'Cebraspe', tipo: 'CE', s: 'amp', d: 2, k: 'ds-c1', pg: 'i', q: 'A amplitude interquartílica é mais afetada por valores extremos do que a amplitude total.', gab: 'E', x: ['mais afetada', 'menos afetada'], com: '<b>O correto seria:</b> <b>menos afetada</b>. Ela usa só Q1 e Q3, e a amplitude total usa justamente o maior e o menor valor.' },
    { id: 'ds-ce08', b: 'Cebraspe', tipo: 'CE', s: 'var', d: 2, k: 'ds-c8', q: 'Se a variância de um conjunto de dados é igual a zero, então todos os valores desse conjunto são iguais.', gab: 'C', com: 'A soma de quadrados só é zero se <b>todos os desvios forem zero</b>, isto é, se cada valor for igual à média.' },
    { id: 'ds-ce09', b: 'Cebraspe', tipo: 'CE', s: 'cv', d: 3, k: 'ds-c7', q: 'Se todos os salários de uma empresa forem reajustados em 10%, o coeficiente de variação dos salários não se alterará.', gab: 'C', com: 'A média e o desvio padrão são multiplicados por 1,1. Na divisão, o fator se cancela, e o <b>CV fica igual</b>.' },
    { id: 'ds-fgv01', b: 'FGV', tipo: 'ME', s: 'var', d: 2, k: 'ds-c2', pg: 'kk-kk', q: 'A variância populacional do conjunto {2, 2, 8, 8} é:',
      alt: ['3;', '6;', '9;', '12;', '36.'], gab: 2, com: 'A média é 5, e cada desvio ao quadrado vale 9. Variância: 36 ÷ 4 = <b>9</b>.', ex: ['É o desvio padrão.', 'É a amplitude total.', '', 'É a variância amostral: 36 ÷ 3.', 'É a soma dos quadrados, sem dividir.'] },
    { id: 'ds-fgv02', b: 'FGV', tipo: 'ME', s: 'prop', d: 3, k: 'ds-c6', pg: 'k-kkk', q: 'A variável X tem média 10 e variância 4. O desvio padrão da variável Y = 3X + 5 é:',
      alt: ['2;', '6;', '11;', '12;', '36.'], gab: 1, com: 'O desvio padrão de X é √4 = 2. Multiplicar por 3 dá <b>6</b>, e somar 5 não altera a dispersão.', ex: ['É o desvio padrão de X.', '', 'Soma o 5, que não altera a dispersão.', 'Multiplica por 3 a variância, e não o desvio padrão.', 'É a variância de Y.'] },
    { id: 'ds-fgv03', b: 'FGV', tipo: 'ME', s: 'cv', d: 2, k: 'ds-c7', pg: 'kk-kk', q: 'Os salários de um setor têm média de R$ 4.000,00 e variância de 160.000. O coeficiente de variação é de:',
      alt: ['1%;', '5%;', '10%;', '20%;', '40%.'], gab: 2, com: 'O desvio padrão é √160.000 = 400. CV = 400 ÷ 4.000 = <b>10%</b>.', ex: ['É o quadrado do coeficiente de variação.', 'Exigiria desvio padrão de 200.', '', 'Exigiria desvio padrão de 800.', 'Resulta de dividir a variância pela média e ler 40 como porcentagem.'] },
    { id: 'ds-fgv04', b: 'FGV', tipo: 'ME', s: 'var', d: 3, k: 'ds-c4', pg: 'k-kkk', q: 'Em uma população de 10 valores, a soma dos valores é 50 e a soma dos seus quadrados é 340. A variância populacional é:',
      alt: ['3;', '9;', '10;', '29;', '34.'], gab: 1, com: 'Média: 50 ÷ 10 = 5. Média dos quadrados: 340 ÷ 10 = 34. Variância: 34 − 25 = <b>9</b>.', ex: ['É o desvio padrão.', '', 'É a variância amostral: 90 ÷ 9.', 'Subtrai a média, e não o seu quadrado.', 'É a média dos quadrados: faltou subtrair o quadrado da média.'] },
    { id: 'ds-fgv05', b: 'FGV', tipo: 'ME', s: 'prop', d: 2, k: 'ds-c6', pg: 'kk-kk', q: 'Uma loja deu desconto de 20% em todos os seus produtos. Se a variância dos preços era 100, ela passou a ser:',
      alt: ['20;', '36;', '64;', '80;', '100.'], gab: 2, com: 'Todos os preços foram multiplicados por 0,8. A variância é multiplicada por 0,8² = 0,64: 100 × 0,64 = <b>64</b>.', ex: ['É só 20% do valor original.', 'É a redução da variância, e não o novo valor.', '', 'Multiplica por 0,8 sem elevar ao quadrado.', 'O desconto percentual multiplica os valores e muda a variância.'] },
    { id: 'ds-fgv06', b: 'FGV', tipo: 'ME', s: 'amp', d: 2, k: 'ds-c1', pg: 'kk-kk', q: 'Em um conjunto de dados, o menor valor é 5, o primeiro quartil é 12, a mediana é 18, o terceiro quartil é 30 e o maior valor é 60. A amplitude interquartílica é:',
      alt: ['6;', '12;', '18;', '48;', '55.'], gab: 2, com: 'Q3 − Q1 = 30 − 12 = <b>18</b>.', ex: ['Subtrai o primeiro quartil da mediana.', 'Subtrai a mediana do terceiro quartil.', '', 'Subtrai o primeiro quartil do maior valor.', 'É a amplitude total: 60 − 5.'] },
    { id: 'ds-fgv07', b: 'FGV', tipo: 'ME', s: 'cv', d: 3, k: 'ds-c7', pg: '-kkkk', q: 'Cinco turmas fizeram a mesma prova. Em termos relativos, a turma com notas mais homogêneas é a que tem:',
      alt: ['média 60 e desvio padrão 6;', 'média 80 e desvio padrão 12;', 'média 50 e desvio padrão 10;', 'média 40 e desvio padrão 5;', 'média 20 e desvio padrão 4.'], gab: 0, com: 'Compare os coeficientes de variação: 6 ÷ 60 = <b>10%</b>, o menor de todos.', ex: ['', 'O CV é 15%.', 'O CV é 20%.', 'O CV é 12,5%.', 'Tem o menor desvio, mas o CV é 20%.'] },
    { id: 'ds-fcc01', b: 'FCC', tipo: 'ME', s: 'amp', d: 1, k: 'ds-c1', pg: 'kkk-k', q: 'A amplitude total do conjunto 7, 15, 3, 22, 10 é',
      alt: ['3.', '12.', '15.', '19.', '22.'], gab: 3, com: 'Maior menos menor: 22 − 3 = <b>19</b>.', ex: ['É o menor valor.', 'Subtrai o último valor da lista, e não o menor.', 'Subtrai o primeiro valor da lista, e não o menor.', '', 'É só o maior valor.'] },
    { id: 'ds-fcc02', b: 'FCC', tipo: 'ME', s: 'var', d: 2, k: 'ds-c2', pg: '-kkkk', q: 'O desvio padrão populacional do conjunto 7, 9, 10, 11, 13 é',
      alt: ['2.', '4.', '5.', '6.', '10.'], gab: 0, com: 'Média 10. Quadrados dos desvios: 9 + 1 + 0 + 1 + 9 = 20. Variância: 20 ÷ 5 = 4. Desvio padrão: √4 = <b>2</b>.', ex: ['', 'É a variância populacional.', 'É a variância amostral: 20 ÷ 4.', 'É a amplitude total.', 'É a média.'] },
    { id: 'ds-fcc03', b: 'FCC', tipo: 'ME', s: 'var', d: 2, k: 'ds-c3', pg: 'kkk-k', q: 'A variância amostral da amostra 5, 7, 12 é',
      alt: ['7.', '8,67.', '8.', '13.', '26.'], gab: 3, com: 'Média 8. Quadrados dos desvios: 9 + 1 + 16 = 26. Na amostra, divide-se por n − 1: 26 ÷ 2 = <b>13</b>.', ex: ['É a mediana e também a amplitude total.', 'É a variância populacional aproximada: 26 ÷ 3.', 'É a média.', '', 'É a soma dos quadrados, sem dividir.'] },
    { id: 'ds-fcc04', b: 'FCC', tipo: 'ME', s: 'prop', d: 2, k: 'ds-c5', pg: 'rri-k', q: 'Somando-se 10 a cada valor de um conjunto de dados,',
      alt: ['a média e o desvio padrão aumentam 10.', 'a média e o desvio padrão não se alteram.', 'a média não se altera e o desvio padrão aumenta 10.', 'a média aumenta 10 e o desvio padrão não se altera.', 'a média aumenta 10 e a variância aumenta 100.'], gab: 3, com: 'Somar uma constante <b>desloca</b> todos os valores juntos: a média muda, mas a dispersão não.', ex: ['O desvio padrão não muda.', 'A média aumenta 10.', 'Está invertido.', '', 'A variância não muda com a soma.'] },
    { id: 'ds-fcc05', b: 'FCC', tipo: 'ME', s: 'cv', d: 2, k: 'ds-c7', pg: 'kkk-k', q: 'Um conjunto de dados tem média 80 e coeficiente de variação de 25%. A variância é',
      alt: ['20.', '25.', '40.', '400.', '2.000.'], gab: 3, com: 'Desvio padrão: 0,25 × 80 = 20. Variância: 20² = <b>400</b>.', ex: ['É o desvio padrão.', 'É o próprio coeficiente, em porcentagem.', 'Dobra o desvio padrão, em vez de elevar ao quadrado.', '', 'Multiplica 80 por 25, sem usar a porcentagem.'] },
    { id: 'ds-fcc06', b: 'FCC', tipo: 'ME', s: 'var', d: 3, k: 'ds-c4', pg: 'kkkk-', q: 'Uma população de 5 valores tem média 6 e variância 13. A soma dos quadrados desses valores é',
      alt: ['49.', '65.', '95.', '180.', '245.'], gab: 4, com: 'Média dos quadrados = variância + quadrado da média = 13 + 36 = 49. A soma é 49 × 5 = <b>245</b>.', ex: ['É a média dos quadrados: faltou multiplicar por 5.', 'Usa só a variância: 13 × 5.', 'Soma a média, e não o seu quadrado: 19 × 5.', 'Usa só o quadrado da média: 36 × 5.', ''] },
    { id: 'ds-fcc07', b: 'FCC', tipo: 'ME', s: 'cv', d: 3, k: 'ds-c7', pg: 'c-cck', q: 'Todos os salários de um órgão, que não são iguais entre si, foram reajustados em 20%. Com isso,',
      alt: ['a média, o desvio padrão e o coeficiente de variação aumentam 20%.', 'a média e o desvio padrão aumentam 20% e o coeficiente de variação não se altera.', 'a média e a variância aumentam 20%.', 'a média aumenta 20% e o desvio padrão não se altera.', 'o desvio padrão aumenta 44% e o coeficiente de variação não se altera.'], gab: 1, com: 'Média e desvio padrão são multiplicados por 1,2, e o fator <b>se cancela</b> no coeficiente de variação.', ex: ['O coeficiente de variação não muda.', '', 'A variância é multiplicada por 1,2² = 1,44: aumenta 44%.', 'O desvio padrão não muda na soma; na multiplicação, muda.', 'Quem aumenta 44% é a variância.'] },
    { id: 'ds-fcc08', b: 'FCC', tipo: 'ME', s: 'prop', d: 3, k: 'ds-c6', pg: 'kk-kk', q: 'A variável X tem desvio padrão 4. O desvio padrão da variável Y = 10 − 2X é',
      alt: ['2.', '4.', '8.', '16.', '18.'], gab: 2, com: 'Só conta o fator, sem o sinal: |−2| × 4 = <b>8</b>. O 10 desloca os valores e não altera a dispersão.', ex: ['Faz 10 − 8, mas o 10 não altera a dispersão.', 'Ignora a multiplicação por 2.', '', 'Usa o fator ao quadrado, que só vale para a variância.', 'Faz 10 + 8, mas o 10 não altera a dispersão.'] }
  ]
});

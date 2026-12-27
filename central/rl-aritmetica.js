/* Central de Estudos — Raciocínio Lógico › Aritmética. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-aritmetica', revisado: '2026-12-27',
  fontes: 'Regras consagradas da aritmética e das unidades de medida; problemas próprios',
  resumo: [
    { t: '🧮 Ordem das operações', ini: 'em uma conta com vários sinais, a ordem muda o resultado. Existe uma ordem fixa.', h: `
      <ul><li><b>1.</b> Parênteses, depois colchetes.</li><li><b>2.</b> Potências e raízes.</li><li><b>3.</b> Vezes e dividir, <b>da esquerda para a direita</b>.</li><li><b>4.</b> Mais e menos, da esquerda para a direita.</li></ul>
      <p><b>Ex.:</b> 20 − 12 ÷ 3 × 2 = 20 − 4 × 2 = 20 − 8 = <b>12</b>.</p>
      <p><b>Fração do restante:</b> gastou 1/4 e, depois, metade do <b>restante</b>. Sobraram 3/4; metade disso é <b>3/8</b> do total.</p>` },
    { t: '🔎 Divisores e primos', ini: 'um número divide outro quando não sobra resto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Divisível por</th><th>Quando</th></tr></thead><tbody>
      <tr><td><b>2</b></td><td>É par</td></tr>
      <tr><td><b>3</b></td><td>A soma dos algarismos divide por 3</td></tr>
      <tr><td><b>4</b></td><td>Os dois últimos algarismos dividem por 4</td></tr>
      <tr><td><b>5</b></td><td>Termina em 0 ou 5</td></tr>
      <tr><td><b>9</b></td><td>A soma dos algarismos divide por 9</td></tr></tbody></table></div>
      <p><b>Primo:</b> tem só <b>dois</b> divisores, o 1 e ele mesmo. O <b>1 não é primo</b>. O 2 é o único primo par.</p>
      <p><b>Quantos divisores?</b> Fatore, some 1 a cada expoente e multiplique. Ex.: 12 = 2² × 3¹ → 3 × 2 = <b>6</b>.</p>
      <p><b>Resto:</b> é sempre <b>menor</b> que o divisor.</p>` },
    { t: '🔁 MMC', ini: 'é o menor número que está na tabuada de todos os números dados.', h: `
      <p><b>Quando usar:</b> coisas que se <b>repetem</b> e voltam a <b>coincidir</b>.</p>
      <p><b>Conta:</b> fatore e pegue <b>todos</b> os primos, com o <b>maior</b> expoente.</p>
      <p><b>Ex.:</b> um remédio a cada 6 horas e outro a cada 8. 6 = 2 × 3 e 8 = 2³. MMC = 2³ × 3 = <b>24</b> horas.</p>` },
    { t: '✂️ MDC', ini: 'é o maior número que divide todos os números dados.', h: `
      <p><b>Quando usar:</b> <b>cortar</b> ou <b>repartir</b> em partes iguais, do <b>maior</b> tamanho, sem sobra.</p>
      <p><b>Conta:</b> fatore e pegue só os primos <b>comuns</b>, com o <b>menor</b> expoente.</p>
      <p><b>Ex.:</b> cortar fitas de 18 m e 30 m em pedaços iguais. 18 = 2 × 3² e 30 = 2 × 3 × 5. MDC = 2 × 3 = <b>6</b> m.</p>
      <p><b>Para dois números:</b> MMC × MDC = <b>produto</b> deles.</p>` },
    { t: '📐 Unidades de medida', ini: 'antes de fazer a conta, deixe tudo na mesma unidade.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>De</th><th>Para</th></tr></thead><tbody>
      <tr><td>1 km</td><td>1.000 m</td></tr>
      <tr><td>1 m²</td><td>10.000 cm²</td></tr>
      <tr><td><b>1 m³</b></td><td><b>1.000 litros</b></td></tr>
      <tr><td>1 litro</td><td>1.000 mL</td></tr>
      <tr><td>1 hora</td><td>60 minutos</td></tr></tbody></table></div>
      <p><b>Hora com vírgula:</b> multiplique a parte decimal por <b>60</b>. Ex.: 1,75 h = 1 h e 0,75 × 60 = <b>1h45</b>.</p>
      <p><b>Somar horários:</b> passou de 60 minutos? Tire 60 e some <b>1 hora</b>.</p>` }
  ],
  bizus: ['Vezes e dividir antes de mais e menos.', 'O 1 não é primo.', 'Coincidir pede MMC.', 'Cortar pede MDC.', 'Um metro cúbico, mil litros.'],
  jogos: [
    { id: 'xd-j1', tipo: 'liga', t: 'O que se faz primeiro?', op: ['Soma', 'Multiplicação'], itens: [
      { q: '5 + 3 × 2', r: 1, e: '3 × 2 = 6, e 5 + 6 = 11.' }, { q: '(5 + 3) × 2', r: 0, e: 'Os parênteses vêm antes: 8 × 2 = 16.' }] },
    { id: 'xd-j2', tipo: 'liga', t: 'É primo?', op: ['Primo', 'Não é primo'], itens: [
      { q: '2', r: 0, e: 'É o único primo par.' }, { q: '1', r: 1, e: 'Só tem um divisor.' }, { q: '21', r: 1, e: '21 = 3 × 7.' }] },
    { id: 'xd-j3', tipo: 'liga', t: 'Qual é o MMC?', op: ['12', '24'], itens: [
      { q: 'De 4 e 6', r: 0, e: '12 é o primeiro múltiplo comum.' }, { q: 'De 3 e 8', r: 1, e: 'Não há primo comum: 3 × 8.' }] },
    { id: 'xd-j4', tipo: 'liga', t: 'MMC ou MDC?', op: ['MMC', 'MDC'], itens: [
      { q: 'Cortar cordas em pedaços iguais, os maiores possíveis', r: 1, e: 'Cortar sem sobra pede MDC.' }, { q: 'Saber quando dois ônibus sairão juntos de novo', r: 0, e: 'Coincidir pede MMC.' }] },
    { id: 'xd-j5', tipo: 'liga', t: 'Quanto vale?', op: ['1h15', '1h30'], itens: [
      { q: '1,5 hora', r: 1, e: '0,5 × 60 = 30 minutos.' }, { q: '1,25 hora', r: 0, e: '0,25 × 60 = 15 minutos.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['ope', 'Operações'], ['div', 'Divisores e primos'], ['mmc', 'MMC'], ['mdc', 'MDC'], ['uni', 'Unidades de medida']],
  tec: [],
  cards: [
    { id: 'xd-c1', f: 'Qual é a ordem das operações?', v: '1. Parênteses<br>2. Potências<br>3. × e ÷<br>4. + e −' },
    { id: 'xd-c2', f: 'Quando um número é divisível por 9?', v: 'A <b>soma dos algarismos</b> divide por 9' },
    { id: 'xd-c3', f: 'O número 1 é primo?', v: '<b>Não</b><br>Tem um só divisor' },
    { id: 'xd-c4', f: 'Como contar os divisores?', v: 'Fatore, <b>some 1</b> a cada expoente e multiplique' },
    { id: 'xd-c5', f: 'Quando usar o MMC?', v: 'Eventos que voltam a <b>coincidir</b>' },
    { id: 'xd-c6', f: 'Quando usar o MDC?', v: '<b>Repartir</b> em partes iguais, as maiores possíveis' },
    { id: 'xd-c7', f: 'MMC × MDC de dois números?', v: 'É o <b>produto</b> deles' },
    { id: 'xd-c8', f: '1 m³ são quantos litros?', v: '<b>1.000</b>' },
    { id: 'xd-c9', f: 'Como passar 2,5 h para minutos?', v: 'Multiplique por <b>60</b>: 150' },
    { id: 'xd-c10', f: 'Maior resto possível ao dividir por 8?', v: '<b>7</b><br>O resto é menor que o divisor' },
    { id: 'xd-c11', f: 'Gastou uma fração do restante?', v: 'Multiplique pela parte que <b>sobrou</b>' },
    { id: 'xd-c12', f: 'O que é número primo?', v: 'Tem só <b>dois</b> divisores: 1 e ele mesmo' },
    { id: 'xd-c13', f: 'Como calcular o MMC?', v: '<b>Todos</b> os primos, com o <b>maior</b> expoente' },
    { id: 'xd-c14', f: 'Como calcular o MDC?', v: 'Primos <b>comuns</b>, com o <b>menor</b> expoente' },
    { id: 'xd-c15', f: 'A soma passou de 60 minutos?', v: 'Tire 60 e some <b>1 hora</b>' },
    { id: 'xd-c16', f: '1 litro são quantos mL?', v: '<b>1.000</b>' }
  ],
  questoes: [
    { id: 'xd-ce01', b: 'Cebraspe', tipo: 'CE', s: 'ope', d: 2, k: 'xd-c1', pg: 'k', q: 'O resultado da expressão 12 + 8 ÷ 4 × 2 é 10.', gab: 'E', x: ['10', '16'], com: '<b>O correto seria:</b> primeiro, 8 ÷ 4 × 2 = 4. Depois, 12 + 4 = <b>16</b>.' },
    { id: 'xd-ce02', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 2, k: 'xd-c2', q: 'O número 4.572 é divisível por 9.', gab: 'C', com: '4 + 5 + 7 + 2 = <b>18</b>, que divide por 9.' },
    { id: 'xd-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mmc', d: 3, k: 'xd-c5', q: 'Dois ônibus saem juntos às 8h. Um parte a cada 12 minutos, e o outro, a cada 18 minutos. Eles voltarão a sair juntos às 8h36.', gab: 'C', com: 'O MMC de 12 e 18 é <b>36</b>.' },
    { id: 'xd-ce04', b: 'Cebraspe', tipo: 'CE', s: 'mdc', d: 2, k: 'xd-c14', pg: 'k', q: 'O MDC de 48 e 60 é 6.', gab: 'E', x: ['é 6', 'é 12'], com: '<b>O correto seria:</b> 48 = 2⁴ × 3 e 60 = 2² × 3 × 5. Os comuns dão 2² × 3 = <b>12</b>.' },
    { id: 'xd-ce05', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 2, k: 'xd-c9', pg: 'k', q: 'Uma prova de 2,5 horas dura 2 horas e 50 minutos.', gab: 'E', x: ['50', '30'], com: '<b>O correto seria:</b> 0,5 × 60 = <b>30</b>.' },
    { id: 'xd-ce06', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 2, k: 'xd-c3', pg: 'c', q: 'O número 1 é primo, pois só se divide por ele mesmo.', gab: 'E', x: ['primo, pois só se divide por ele mesmo', 'nem primo nem composto'], com: '<b>O correto seria:</b> o primo tem exatamente <b>dois</b> divisores, e o 1 tem um só.' },
    { id: 'xd-ce07', b: 'Cebraspe', tipo: 'CE', s: 'mdc', d: 3, k: 'xd-c7', q: 'O produto do MMC pelo MDC de dois números naturais positivos é igual ao produto desses dois números.', gab: 'C', com: 'Ex.: para 4 e 6, <b>12 × 2 = 24</b> e 4 × 6 = 24.' },
    { id: 'xd-ce08', b: 'Cebraspe', tipo: 'CE', s: 'uni', d: 2, k: 'xd-c8', q: 'Um reservatório de 3 m³ comporta 3.000 litros.', gab: 'C', com: 'Cada metro cúbico equivale a <b>1.000 litros</b>.' },
    { id: 'xd-ce09', b: 'Cebraspe', tipo: 'CE', s: 'div', d: 3, k: 'xd-c4', q: 'O número 360 tem 24 divisores positivos.', gab: 'C', com: '360 = 2³ × 3² × 5¹. Assim, 4 × 3 × 2 = <b>24</b>.' },
    { id: 'xd-fgv01', b: 'FGV', tipo: 'ME', s: 'mmc', d: 3, k: 'xd-c5', pg: 'k-kkk', q: 'Três luzes piscam a cada 15, 20 e 24 segundos. Às 10h, piscaram juntas. A próxima vez em que piscarão juntas será às:',
      alt: ['10h01min;', '10h02min;', '10h04min;', '10h06min;', '10h20min.'], gab: 1, com: 'O MMC é 120 segundos, ou seja, <b>2 minutos</b>.', ex: ['Considerou só as luzes de 15 e 20 segundos.', '', 'Será a segunda vez, e não a próxima.', 'Será a terceira vez, e não a próxima.', 'Tratou 20 segundos como 20 minutos.'] },
    { id: 'xd-fgv02', b: 'FGV', tipo: 'ME', s: 'mdc', d: 3, k: 'xd-c6', pg: 'kk-kk', q: 'Um marceneiro tem duas tábuas, de 84 cm e de 120 cm. Quer cortá-las em pedaços iguais, do maior tamanho possível, sem sobra. O total de pedaços será:',
      alt: ['10;', '12;', '17;', '34;', '204.'], gab: 2, com: 'O MDC é 12 cm: 84 ÷ 12 + 120 ÷ 12 = <b>7 + 10</b>.', ex: ['Contou só a tábua maior.', 'É o tamanho de cada pedaço, em centímetros.', '', 'Usou pedaços de 6 cm, que não são os maiores.', 'Somou os comprimentos das tábuas.'] },
    { id: 'xd-fgv03', b: 'FGV', tipo: 'ME', s: 'uni', d: 3, k: 'xd-c15', pg: 'kkk-k', q: 'Um cinema exibirá, sem intervalo, um filme de 1h25min e outro de 48min. A sessão começa às 14h50min. O segundo filme termina às:',
      alt: ['15h38min;', '16h15min;', '16h53min;', '17h03min;', '17h13min.'], gab: 3, com: 'A duração total é de <b>2h13min</b>.', ex: ['Somou só o segundo filme.', 'Somou só o primeiro filme.', 'Perdeu 10 minutos na soma.', '', 'Somou 10 minutos a mais.'] },
    { id: 'xd-fgv04', b: 'FGV', tipo: 'ME', s: 'ope', d: 3, k: 'xd-c1', pg: '-kkkk', q: 'Ana comprou 3 cadernos de R$ 18,50 e 4 canetas de R$ 2,75. Pagou com uma nota de R$ 100,00. O troco é de:',
      alt: ['R$ 33,50;', 'R$ 44,50;', 'R$ 66,50;', 'R$ 78,75;', 'R$ 89,00.'], gab: 0, com: '3 × 18,50 + 4 × 2,75 = 55,50 + 11,00 = <b>R$ 66,50</b> gastos.', ex: ['', 'Descontou só os cadernos.', 'É o valor da compra.', 'Contou só um caderno e uma caneta.', 'Descontou só as canetas.'] },
    { id: 'xd-fgv05', b: 'FGV', tipo: 'ME', s: 'div', d: 3, k: 'xd-c10', pg: 'kk-kk', q: 'Ao dividir um número natural por 8, o quociente é 15, e o resto é o maior possível. Esse número é:',
      alt: ['120;', '121;', '127;', '128;', '135.'], gab: 2, com: '8 × 15 + <b>7</b> = 127.', ex: ['Usou resto zero.', 'Usou resto 1, que é o menor resto diferente de zero.', '', 'Usou resto 8, igual ao divisor.', 'Somou o quociente no lugar do resto.'] },
    { id: 'xd-fgv06', b: 'FGV', tipo: 'ME', s: 'mdc', d: 3, k: 'xd-c6', pg: 'kk-kk', q: 'Com 36 meninas e 48 meninos, uma escola formará o maior número possível de equipes, todas com a mesma composição e sem deixar ninguém de fora. O total de integrantes de cada equipe será:',
      alt: ['3;', '4;', '7;', '12;', '14.'], gab: 2, com: 'O MDC é 12 equipes: 36 ÷ 12 + 48 ÷ 12 = <b>3 + 4</b>.', ex: ['Contou só as meninas.', 'Contou só os meninos.', '', 'É o número de equipes.', 'Formou 6 equipes, que não é o maior número.'] },
    { id: 'xd-fgv07', b: 'FGV', tipo: 'ME', s: 'uni', d: 3, k: 'xd-c16', pg: 'kk-kk', q: 'Um frasco tem 0,6 litro de xarope. O paciente toma duas doses de 15 mL por dia. O frasco dura:',
      alt: ['2 dias;', '10 dias;', '20 dias;', '40 dias;', '80 dias.'], gab: 2, com: '0,6 litro = 600 mL, e são <b>30 mL por dia</b>.', ex: ['Usou 60 mL no lugar de 600.', 'Contou quatro doses por dia.', '', 'É o número de doses do frasco.', 'Multiplicou as doses por dois, em vez de dividir.'] },
    { id: 'xd-fcc01', b: 'FCC', tipo: 'ME', s: 'mmc', d: 2, k: 'xd-c13', pg: 'kkk-k', q: 'O MMC de 8, 12 e 30 é',
      alt: ['2.', '30.', '60.', '120.', '2.880.'], gab: 3, com: '8 = 2³, 12 = 2² × 3 e 30 = 2 × 3 × 5. MMC = 2³ × 3 × 5 = <b>120</b>.', ex: ['É o MDC dos três.', 'É só o maior dos números.', 'Não é múltiplo de 8.', '', 'Multiplicou os três números.'] },
    { id: 'xd-fcc02', b: 'FCC', tipo: 'ME', s: 'div', d: 2, k: 'xd-c12', pg: 'kkk-k', q: 'A soma dos números primos maiores que 10 e menores que 20 é',
      alt: ['41.', '43.', '47.', '60.', '75.'], gab: 3, com: 'São <b>11, 13, 17 e 19</b>.', ex: ['Esqueceu o 19.', 'Esqueceu o 17.', 'Esqueceu o 13.', '', 'Incluiu o 15, que não é primo.'] },
    { id: 'xd-fcc03', b: 'FCC', tipo: 'ME', s: 'uni', d: 2, k: 'xd-c9', pg: 'k-kkk', q: 'Em minutos, 2,75 horas correspondem a',
      alt: ['135.', '165.', '180.', '195.', '275.'], gab: 1, com: '2,75 × <b>60</b> = 165.', ex: ['É o mesmo que 2h15.', '', 'Arredondou para 3 horas.', 'É o mesmo que 3h15.', 'Multiplicou por 100.'] },
    { id: 'xd-fcc04', b: 'FCC', tipo: 'ME', s: 'ope', d: 2, k: 'xd-c1', pg: 'kk-kk', q: 'O valor de 30 − [4 + 3 × (5 − 2)] é',
      alt: ['9.', '13.', '17.', '35.', '43.'], gab: 2, com: '3 × 3 = 9; 4 + 9 = 13; 30 − 13 = <b>17</b>.', ex: ['Somou 4 + 3 antes de multiplicar.', 'Parou no valor dos colchetes.', '', 'Não tirou o 9: somou.', 'Somou os colchetes, em vez de tirar.'] },
    { id: 'xd-fcc05', b: 'FCC', tipo: 'ME', s: 'mdc', d: 3, k: 'xd-c7', pg: 'k-kkk', q: 'O MDC de dois números é 6, e o MMC é 180. Um deles é 36. O outro é',
      alt: ['5.', '30.', '60.', '144.', '174.'], gab: 1, com: '6 × 180 ÷ 36 = <b>30</b>.', ex: ['Dividiu 180 por 36 e esqueceu o MDC.', '', 'O MDC de 36 e 60 é 12, e não 6.', 'Tirou 36 de 180.', 'Tirou 6 de 180.'] },
    { id: 'xd-fcc06', b: 'FCC', tipo: 'ME', s: 'uni', d: 3, k: 'xd-c8', pg: 'kkk-k', q: 'Uma caixa com medidas internas de 1,2 m, 0,5 m e 1 m, cheia de água, contém',
      alt: ['2,7 litros.', '6 litros.', '60 litros.', '600 litros.', '6.000 litros.'], gab: 3, com: '1,2 × 0,5 × 1 = 0,6 m³, e 0,6 × <b>1.000</b> = 600.', ex: ['Somou as medidas.', 'Multiplicou o volume por 10.', 'Multiplicou o volume por 100.', '', 'Multiplicou o volume por 10.000.'] },
    { id: 'xd-fcc07', b: 'FCC', tipo: 'ME', s: 'div', d: 1, k: 'xd-c12', pg: 'kkkk-', q: 'É número primo',
      alt: ['51.', '57.', '87.', '91.', '97.'], gab: 4, com: 'Ele só se divide por <b>1 e por ele mesmo</b>.', ex: ['51 = 3 × 17.', '57 = 3 × 19.', '87 = 3 × 29.', '91 = 7 × 13.', ''] },
    { id: 'xd-fcc08', b: 'FCC', tipo: 'ME', s: 'ope', d: 3, k: 'xd-c11', pg: 'kkk-k', q: 'De uma verba, 2/5 foram para obras. Do restante, 1/3 foi para móveis. Sobraram R$ 24.000,00. O valor da verba era',
      alt: ['R$ 36.000,00.', 'R$ 40.000,00.', 'R$ 48.000,00.', 'R$ 60.000,00.', 'R$ 90.000,00.'], gab: 3, com: 'Sobraram 2/3 de 3/5, ou seja, <b>2/5</b> do total: 24.000 ÷ 2 × 5.', ex: ['É o que restou depois das obras.', 'Descontou só as obras.', 'Dobrou o valor que sobrou.', '', 'Tirou 1/3 do total, e não do restante.'] }
  ]
});

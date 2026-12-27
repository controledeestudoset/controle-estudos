/* Central de Estudos — Raciocínio Lógico › Sequências e progressões. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-sequencias', revisado: '2026-12-27',
  fontes: 'Regras consagradas de sequências, progressão aritmética e progressão geométrica; problemas próprios',
  resumo: [
    { t: '🧩 Padrões', ini: 'descubra a regra que leva de um termo ao próximo. Depois, é só continuar.', h: `
      <ul><li><b>1.</b> Veja as <b>diferenças</b> entre os vizinhos.</li><li><b>2.</b> Não deu? Veja se <b>multiplica</b>.</li><li><b>3.</b> Não deu? Veja se cada termo é a <b>soma dos dois anteriores</b>.</li></ul>
      <p><b>Ex.:</b> 2, 5, 10, 17. As diferenças são 3, 5, 7. A próxima é 9: <b>26</b>.</p>
      <p><b>Grupo que se repete:</b> divida a posição pelo <b>tamanho do grupo</b> e olhe o <b>resto</b>. Resto <b>zero</b> é o <b>último</b> do grupo.</p>
      <p><b>Ex.:</b> ABCABC…, 50ª letra: 50 ÷ 3 dá resto 2 → <b>B</b>.</p>` },
    { t: '➕ PA: termo geral', ini: 'na progressão aritmética, soma-se sempre o mesmo número, que é a razão.', h: `
      <p><b>Termo de posição n</b> = primeiro + <b>(n − 1)</b> × razão.</p>
      <p><b>Ex.:</b> 4, 7, 10… O 11º termo é 4 + 10 × 3 = <b>34</b>.</p>
      <ul><li><b>Razão positiva:</b> cresce. <b>Negativa:</b> decresce.</li><li><b>Termo do meio:</b> é a <b>média</b> dos vizinhos.</li><li><b>Quantos termos?</b> (último − primeiro) ÷ razão <b>+ 1</b>.</li></ul>
      <p><b>Três termos em PA:</b> o do meio é a <b>soma ÷ 3</b>.</p>` },
    { t: '🧱 Soma da PA', ini: 'junte o primeiro com o último, o segundo com o penúltimo. Todos os pares dão a mesma soma.', h: `
      <p><b>Soma</b> = (primeiro + último) × quantidade <b>÷ 2</b>.</p>
      <p><b>Ex.:</b> 1 + 2 + … + 20 = (1 + 20) × 20 ÷ 2 = <b>210</b>.</p>
      <p><b>Antes de somar</b>, ache o <b>último termo</b> e a <b>quantidade</b> de termos.</p>
      <p><b>Soma dos n primeiros ímpares:</b> <b>n²</b>. Ex.: 1 + 3 + 5 + 7 = 4² = <b>16</b>.</p>` },
    { t: '✖️ PG: termo geral', ini: 'na progressão geométrica, multiplica-se sempre pelo mesmo número, que é a razão.', h: `
      <p><b>Termo de posição n</b> = primeiro × razão elevada a <b>(n − 1)</b>.</p>
      <p><b>Ex.:</b> 5, 10, 20… O 5º termo é 5 × 2⁴ = <b>80</b>.</p>
      <ul><li><b>Achar a razão:</b> divida um termo pelo <b>anterior</b>.</li><li><b>Do 2º ao 5º termo</b> há <b>3</b> multiplicações: 5 − 2.</li><li><b>Razão entre 0 e 1</b>, com termos positivos: <b>decresce</b>.</li></ul>` },
    { t: '♾️ Soma da PG', ini: 'também há uma conta pronta para somar os termos da PG. E, às vezes, dá para somar infinitos termos.', h: `
      <p><b>Soma de n termos</b> = primeiro × (razão elevada a n <b>− 1</b>) ÷ (razão <b>− 1</b>).</p>
      <p><b>Ex.:</b> 2 + 6 + 18 + 54 = 2 × (3⁴ − 1) ÷ 2 = <b>80</b>.</p>
      <p><b>Infinitos termos</b>, com razão entre −1 e 1: primeiro ÷ <b>(1 − razão)</b>.</p>
      <p><b>Ex.:</b> 6 + 3 + 1,5 + … = 6 ÷ (1 − 0,5) = <b>12</b>.</p>` }
  ],
  bizus: ['Primeiro, olhe as diferenças.', 'Do primeiro ao décimo, nove passos.', 'Primeiro mais último, vezes metade.', 'PA soma; PG multiplica.', 'Soma infinita só com razão pequena.'],
  jogos: [
    { id: 'xu-j1', tipo: 'liga', t: 'Qual é o próximo?', op: ['16', '21'], itens: [
      { q: '1, 2, 4, 7, 11, …', r: 0, e: 'Soma 1, 2, 3, 4 e 5.' }, { q: '3, 5, 8, 13, …', r: 1, e: 'Soma os dois anteriores: 8 + 13.' }] },
    { id: 'xu-j2', tipo: 'liga', t: 'PA que começa em 10, com razão 5', op: ['30', '55'], itens: [
      { q: '5º termo', r: 0, e: '10 + 4 × 5.' }, { q: '10º termo', r: 1, e: '10 + 9 × 5.' }] },
    { id: 'xu-j3', tipo: 'liga', t: 'Quanto dá a soma?', op: ['25', '55'], itens: [
      { q: '1 + 2 + 3 + … + 10', r: 1, e: '11 × 10 ÷ 2.' }, { q: '1 + 3 + 5 + 7 + 9', r: 0, e: 'São 5 ímpares: 5².' }] },
    { id: 'xu-j4', tipo: 'liga', t: 'PA ou PG?', op: ['PA', 'PG'], itens: [
      { q: '4, 12, 36, 108', r: 1, e: 'Multiplica por 3.' }, { q: '20, 17, 14, 11', r: 0, e: 'Soma −3.' }] },
    { id: 'xu-j5', tipo: 'liga', t: 'Dá para somar infinitos termos?', op: ['Dá', 'Não dá'], itens: [
      { q: 'PG 9, 3, 1, …', r: 0, e: 'A razão é 1/3.' }, { q: 'PG 1, 2, 4, …', r: 1, e: 'A razão é 2, e a soma cresce sem parar.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['pad', 'Padrões'], ['pat', 'PA: termo geral'], ['pas', 'Soma da PA'], ['pgt', 'PG: termo geral'], ['pgs', 'Soma da PG']],
  tec: [],
  cards: [
    { id: 'xu-c1', f: 'Termo geral da PA?', v: 'Primeiro + <b>(n − 1)</b> × razão' },
    { id: 'xu-c2', f: 'Soma da PA?', v: '(Primeiro + último) × quantidade <b>÷ 2</b>' },
    { id: 'xu-c3', f: 'Termo do meio, em uma PA?', v: '<b>Média</b> dos vizinhos' },
    { id: 'xu-c4', f: 'Termo geral da PG?', v: 'Primeiro × razão elevada a <b>(n − 1)</b>' },
    { id: 'xu-c5', f: 'Soma da PG?', v: 'Primeiro × (razãoⁿ − 1) ÷ <b>(razão − 1)</b>' },
    { id: 'xu-c6', f: 'Soma da PG infinita?', v: 'Primeiro ÷ <b>(1 − razão)</b>' },
    { id: 'xu-c7', f: 'Grupo que se repete: como achar a posição?', v: 'Divida pelo tamanho do grupo<br>Olhe o <b>resto</b>' },
    { id: 'xu-c8', f: 'Primeiro passo para achar o padrão?', v: 'Ver as <b>diferenças</b> entre vizinhos' },
    { id: 'xu-c9', f: 'PA com razão negativa?', v: '<b>Decresce</b>' },
    { id: 'xu-c10', f: 'PG positiva com razão entre 0 e 1?', v: '<b>Decresce</b>' },
    { id: 'xu-c11', f: 'Como achar a razão da PG?', v: 'Divida um termo pelo <b>anterior</b>' },
    { id: 'xu-c12', f: 'Quantos termos tem a PA?', v: '(Último − primeiro) ÷ razão <b>+ 1</b>' },
    { id: 'xu-c13', f: 'Três termos em PA somam 30. E o do meio?', v: '30 ÷ 3 = <b>10</b>' },
    { id: 'xu-c14', f: 'Soma dos n primeiros ímpares?', v: '<b>n²</b>' },
    { id: 'xu-c15', f: '1, 1, 2, 3, 5, 8: qual é a regra?', v: 'Soma dos <b>dois anteriores</b>' },
    { id: 'xu-c16', f: 'Do 2º ao 5º termo da PG, quantas razões?', v: '<b>3</b><br>5 − 2' }
  ],
  questoes: [
    { id: 'xu-ce01', b: 'Cebraspe', tipo: 'CE', s: 'pat', d: 2, k: 'xu-c1', q: 'Na progressão aritmética 5, 9, 13, …, o 20º termo é 81.', gab: 'C', com: '5 + <b>19</b> × 4 = 81.' },
    { id: 'xu-ce02', b: 'Cebraspe', tipo: 'CE', s: 'pas', d: 2, k: 'xu-c14', q: 'A soma dos dez primeiros números naturais ímpares é 100.', gab: 'C', com: '10² = <b>100</b>.' },
    { id: 'xu-ce03', b: 'Cebraspe', tipo: 'CE', s: 'pgt', d: 2, k: 'xu-c4', pg: 'k', q: 'Na progressão geométrica 3, 6, 12, …, o sexto termo é 192.', gab: 'E', x: ['192', '96'], com: '<b>O correto seria:</b> 3 × 2⁵ = <b>96</b>.' },
    { id: 'xu-ce04', b: 'Cebraspe', tipo: 'CE', s: 'pad', d: 2, k: 'xu-c15', pg: 'k', q: 'Na sequência 1, 1, 2, 3, 5, 8, …, o próximo termo é 12.', gab: 'E', x: ['12', '13'], com: '<b>O correto seria:</b> cada termo é a soma dos <b>dois anteriores</b>: 5 + 8.' },
    { id: 'xu-ce05', b: 'Cebraspe', tipo: 'CE', s: 'pgs', d: 3, k: 'xu-c6', q: 'A soma dos infinitos termos da progressão geométrica 8, 4, 2, 1, … é igual a 16.', gab: 'C', com: '8 ÷ (1 − 0,5) = <b>16</b>.' },
    { id: 'xu-ce06', b: 'Cebraspe', tipo: 'CE', s: 'pat', d: 2, k: 'xu-c3', pg: 't', q: 'Em uma progressão aritmética de três termos, o termo do meio é a soma dos outros dois.', gab: 'E', x: ['soma', 'média'], com: '<b>O correto seria:</b> ex.: em 4, 7, 10, o meio é (4 + 10) ÷ 2 = <b>7</b>.' },
    { id: 'xu-ce07', b: 'Cebraspe', tipo: 'CE', s: 'pgt', d: 3, k: 'xu-c10', q: 'É decrescente a progressão geométrica com primeiro termo positivo e razão entre 0 e 1.', gab: 'C', com: 'Cada termo é só <b>uma parte</b> do anterior.' },
    { id: 'xu-ce08', b: 'Cebraspe', tipo: 'CE', s: 'pad', d: 3, k: 'xu-c7', q: 'Escrevendo-se a palavra CONCURSO várias vezes seguidas, sem espaços, a 100ª letra será C.', gab: 'C', com: 'A palavra tem 8 letras, e 100 ÷ 8 dá <b>resto 4</b>. A quarta letra é C.' },
    { id: 'xu-ce09', b: 'Cebraspe', tipo: 'CE', s: 'pat', d: 2, k: 'xu-c9', pg: 'i', q: 'Uma progressão aritmética de razão negativa é crescente.', gab: 'E', x: ['crescente', 'decrescente'], com: '<b>O correto seria:</b> a cada passo, <b>diminui-se</b> o mesmo valor.' },
    { id: 'xu-fgv01', b: 'FGV', tipo: 'ME', s: 'pas', d: 3, k: 'xu-c2', pg: 'kk-kk', q: 'Rita guardou R$ 50,00 no primeiro mês. A cada mês seguinte, guardou R$ 20,00 a mais que no anterior. Em 12 meses, ela guardou ao todo:',
      alt: ['R$ 270,00;', 'R$ 600,00;', 'R$ 1.920,00;', 'R$ 3.240,00;', 'R$ 3.840,00.'], gab: 2, com: 'No último mês foram 50 + 11 × 20 = 270. A soma é (50 + 270) × 12 ÷ 2 = <b>1.920</b>.', ex: ['É o valor só do último mês.', 'Ignorou os aumentos.', '', 'Usou o último valor em todos os meses.', 'Esqueceu de dividir por 2.'] },
    { id: 'xu-fgv02', b: 'FGV', tipo: 'ME', s: 'pad', d: 3, k: 'xu-c7', pg: 'kk-kk', q: 'Um painel acende uma luz por vez, nesta ordem, que se repete: verde, amarela, azul, vermelha e branca. A 2.023ª luz a acender será:',
      alt: ['amarela;', 'verde;', 'azul;', 'vermelha;', 'branca.'], gab: 2, com: '2.023 ÷ 5 dá <b>resto 3</b>.', ex: ['Seria resto 2.', 'Seria resto 1.', '', 'Seria resto 4.', 'Seria resto zero.'] },
    { id: 'xu-fgv03', b: 'FGV', tipo: 'ME', s: 'pgt', d: 3, k: 'xu-c4', pg: 'kkk-k', q: 'Um boato foi contado a 4 pessoas no primeiro dia. A cada dia, o número de novas pessoas que o ouvem triplica. As novas pessoas do sexto dia são:',
      alt: ['36;', '108;', '324;', '972;', '1.456.'], gab: 3, com: '4 × 3⁵ = 4 × 243 = <b>972</b>.', ex: ['É o número do terceiro dia.', 'É o número do quarto dia.', 'É o número do quinto dia.', '', 'É a soma dos seis dias.'] },
    { id: 'xu-fgv04', b: 'FGV', tipo: 'ME', s: 'pat', d: 3, k: 'xu-c12', pg: 'k-kkk', q: 'Em um teatro, a primeira fila tem 18 lugares, cada fila tem 3 lugares a mais que a anterior, e a última tem 75. O número de filas é:',
      alt: ['19;', '20;', '21;', '25;', '57.'], gab: 1, com: '(75 − 18) ÷ 3 = 19, e 19 + <b>1</b> = 20.', ex: ['Esqueceu de contar a primeira fila.', '', 'Somou 1 a mais.', 'Dividiu 75 por 3.', 'É a diferença de lugares entre a última e a primeira.'] },
    { id: 'xu-fgv05', b: 'FGV', tipo: 'ME', s: 'pgs', d: 3, k: 'xu-c5', pg: 'kkkk-', q: 'Um torneio tem 64 equipes. Em cada rodada, elas jogam em pares, e só a vencedora segue. O número total de jogos, até restar a campeã, é:',
      alt: ['6;', '31;', '32;', '62;', '63.'], gab: 4, com: '32 + 16 + 8 + 4 + 2 + 1 = <b>63</b>.', ex: ['É o número de rodadas.', 'Esqueceu os jogos da primeira rodada.', 'Contou só a primeira rodada.', 'Esqueceu a final.', ''] },
    { id: 'xu-fgv06', b: 'FGV', tipo: 'ME', s: 'pad', d: 3, k: 'xu-c8', pg: 'kk-kk', q: 'Na sequência 2, 3, 5, 9, 17, …, mantido o padrão, o próximo termo é:',
      alt: ['25;', '26;', '33;', '34;', '35.'], gab: 2, com: 'As diferenças são 1, 2, 4 e 8. A próxima é <b>16</b>.', ex: ['Repetiu a diferença 8.', 'Somou os dois últimos termos.', '', 'Apenas dobrou o último termo.', 'Dobrou o último termo e somou 1.'] },
    { id: 'xu-fgv07', b: 'FGV', tipo: 'ME', s: 'pas', d: 3, k: 'xu-c2', pg: '-kkkk', q: 'A soma dos múltiplos de 4 de 1 a 100 é:',
      alt: ['1.300;', '1.352;', '2.500;', '2.600;', '5.050.'], gab: 0, com: 'São 25 termos, de 4 a 100: (4 + 100) × 25 ÷ 2 = <b>1.300</b>.', ex: ['', 'Contou 26 termos.', 'Multiplicou 25 por 100.', 'Esqueceu de dividir por 2.', 'Somou todos os números de 1 a 100.'] },
    { id: 'xu-fcc01', b: 'FCC', tipo: 'ME', s: 'pat', d: 2, k: 'xu-c1', pg: '-kkkk', q: 'O 15º termo da progressão aritmética de primeiro termo 7 e razão 5 é',
      alt: ['77.', '72.', '75.', '70.', '82.'], gab: 0, com: '7 + <b>14</b> × 5 = 77.', ex: ['', 'É o 14º termo.', 'Multiplicou 15 por 5.', 'Esqueceu de somar o primeiro termo.', 'É o 16º termo.'] },
    { id: 'xu-fcc02', b: 'FCC', tipo: 'ME', s: 'pgt', d: 2, k: 'xu-c11', pg: '-kkkk', q: 'A razão da progressão geométrica 2, 10, 50, … é',
      alt: ['5.', '8.', '10.', '25.', '40.'], gab: 0, com: '10 ÷ 2 = <b>5</b>.', ex: ['', 'É a diferença entre os dois primeiros termos.', 'É o segundo termo.', 'Dividiu o terceiro termo pelo primeiro.', 'É a diferença entre o terceiro e o segundo termos.'] },
    { id: 'xu-fcc03', b: 'FCC', tipo: 'ME', s: 'pas', d: 2, k: 'xu-c2', pg: 'kkk-k', q: 'A soma dos 10 primeiros termos da progressão aritmética 3, 7, 11, … é',
      alt: ['195.', '390.', '230.', '210.', '420.'], gab: 3, com: 'O 10º termo é 39. (3 + 39) × 10 ÷ 2 = <b>210</b>.', ex: ['Esqueceu de somar o primeiro termo ao último.', 'Multiplicou o último termo por 10.', 'Usou o 11º termo como último.', '', 'Esqueceu de dividir por 2.'] },
    { id: 'xu-fcc04', b: 'FCC', tipo: 'ME', s: 'pad', d: 2, k: 'xu-c8', pg: 'kk-kk', q: 'O próximo termo da sequência 3, 6, 11, 18, 27, … é',
      alt: ['36.', '37.', '38.', '40.', '45.'], gab: 2, com: 'As diferenças são 3, 5, 7 e 9. A próxima é <b>11</b>.', ex: ['Repetiu a diferença 9.', 'Somou 10.', '', 'Somou 13.', 'Somou os dois últimos termos.'] },
    { id: 'xu-fcc05', b: 'FCC', tipo: 'ME', s: 'pgt', d: 3, k: 'xu-c16', pg: 'kkkk-', q: 'Em uma progressão geométrica, o segundo termo é 6, e o quinto é 162. O sétimo termo é',
      alt: ['2.', '3.', '27.', '486.', '1.458.'], gab: 4, com: '162 ÷ 6 = 27 = 3³. A razão é 3, e 162 × 3 × 3 = <b>1.458</b>.', ex: ['É o primeiro termo.', 'É a razão.', 'É a razão elevada ao cubo.', 'É o sexto termo.', ''] },
    { id: 'xu-fcc06', b: 'FCC', tipo: 'ME', s: 'pgs', d: 3, k: 'xu-c5', pg: 'k-kkk', q: 'A soma dos 6 primeiros termos da progressão geométrica 1, 3, 9, … é',
      alt: ['243.', '364.', '728.', '729.', '1.093.'], gab: 1, com: '(3⁶ − 1) ÷ (3 − 1) = 728 ÷ 2 = <b>364</b>.', ex: ['É só o sexto termo.', '', 'Esqueceu de dividir por 2.', 'É o sétimo termo.', 'Somou 7 termos.'] },
    { id: 'xu-fcc07', b: 'FCC', tipo: 'ME', s: 'pad', d: 1, k: 'xu-c8', pg: 'k-kkk', q: 'Na sequência de letras A, C, E, G, …, a próxima é',
      alt: ['F.', 'I.', 'J.', 'H.', 'K.'], gab: 1, com: 'Pula-se <b>uma letra</b> por vez.', ex: ['Ela vem antes do G.', '', 'Pulou duas letras.', 'Não pulou nenhuma letra.', 'Pulou três letras.'] },
    { id: 'xu-fcc08', b: 'FCC', tipo: 'ME', s: 'pat', d: 3, k: 'xu-c13', pg: 'kkk-k', q: 'Três números estão em progressão aritmética de razão 5 e somam 24. O maior deles é',
      alt: ['3.', '5.', '8.', '13.', '19.'], gab: 3, com: 'O do meio é 24 ÷ 3 = 8. O maior é 8 + <b>5</b>.', ex: ['É o menor.', 'É a razão.', 'É o do meio.', '', 'Tirou a razão da soma.'] }
  ]
});

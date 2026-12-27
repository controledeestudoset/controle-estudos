/* Central de Estudos — Raciocínio Lógico › Matrizes e geometria. Conteúdo autoral; ids FIXOS. */
centralAdd({
  id: 'rl-matrizes', revisado: '2026-12-27',
  fontes: 'Regras consagradas de matrizes, determinantes, geometria e trigonometria; problemas próprios',
  resumo: [
    { t: '🔢 Matrizes', ini: 'matriz é uma tabela de números. Primeiro se contam as linhas, depois as colunas.', h: `
      <p><b>2 × 3</b> quer dizer 2 <b>linhas</b> e 3 <b>colunas</b>.</p>
      <p><b>Multiplicar:</b> só dá se as <b>colunas da primeira</b> forem iguais às <b>linhas da segunda</b>.</p>
      <p><b>Tamanho do resultado:</b> 2 × <b>3</b> com <b>3</b> × 5 dá <b>2 × 5</b>.</p>
      <p><b>Como se faz:</b> linha vezes coluna. Linha (1, 2) com coluna (5, 6): 1 × 5 + 2 × 6 = <b>17</b>.</p>
      <ul><li><b>A ordem importa:</b> A × B pode ser diferente de B × A.</li><li><b>Transposta:</b> as linhas viram colunas.</li></ul>` },
    { t: '🧮 Determinante', ini: 'é um número que se tira de uma matriz quadrada, com tantas linhas quantas colunas.', h: `
      <p><b>2 × 2:</b> multiplique em <b>cruz</b> e subtraia.</p>
      <div class="ce-tw"><table class="tbl"><tbody>
      <tr><td><b>5</b></td><td>3</td></tr>
      <tr><td>2</td><td><b>4</b></td></tr></tbody></table></div>
      <p>5 × 4 − 3 × 2 = 20 − 6 = <b>14</b>.</p>
      <p><b>Dá zero quando:</b></p>
      <ul><li>há uma linha ou coluna só de <b>zeros</b>;</li><li>há duas linhas ou colunas <b>iguais</b> ou <b>proporcionais</b>.</li></ul>` },
    { t: '🟦 Áreas', ini: 'área é o espaço que a figura ocupa no plano. Perímetro é a volta completa.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Figura</th><th>Área</th></tr></thead><tbody>
      <tr><td><b>Retângulo</b></td><td>base × altura</td></tr>
      <tr><td><b>Triângulo</b></td><td>base × altura <b>÷ 2</b></td></tr>
      <tr><td><b>Trapézio</b></td><td>soma das bases × altura <b>÷ 2</b></td></tr>
      <tr><td><b>Quadrado</b>, pela diagonal</td><td>diagonal² <b>÷ 2</b></td></tr>
      <tr><td><b>Círculo</b></td><td>π × raio²</td></tr></tbody></table></div>
      <p><b>Volta do círculo:</b> 2 × π × raio.</p>
      <p><b>Dobrou os lados?</b> A área fica <b>4 vezes</b> maior.</p>
      <p><b>Moldura ou calçada:</b> área de fora − área de dentro.</p>` },
    { t: '📦 Volumes', ini: 'volume é o espaço que cabe dentro do objeto.', h: `
      <div class="ce-tw"><table class="tbl"><thead><tr><th>Sólido</th><th>Volume</th></tr></thead><tbody>
      <tr><td><b>Caixa</b></td><td>comprimento × largura × altura</td></tr>
      <tr><td><b>Cubo</b></td><td>aresta³</td></tr>
      <tr><td><b>Cilindro</b></td><td>π × raio² × altura</td></tr>
      <tr><td><b>Cone e pirâmide</b></td><td>área da base × altura <b>÷ 3</b></td></tr></tbody></table></div>
      <p><b>Dobrou todas as medidas?</b> O volume fica <b>8 vezes</b> maior.</p>
      <p><b>Lembre:</b> 1 m³ = 1.000 litros.</p>` },
    { t: '📐 Triângulo retângulo', ini: 'é o triângulo que tem um canto reto. O lado maior fica em frente a esse canto e se chama hipotenusa.', h: `
      <p><b>Pitágoras:</b> hipotenusa² = cateto² + cateto². Ex.: 3² + 4² = 25 = <b>5²</b>.</p>
      <p><b>Trios que caem muito:</b> 3-4-5, 5-12-13 e seus múltiplos.</p>
      <ul><li><b>Seno</b> = cateto <b>oposto</b> ÷ hipotenusa</li><li><b>Cosseno</b> = cateto <b>adjacente</b> ÷ hipotenusa</li><li><b>Tangente</b> = <b>oposto</b> ÷ <b>adjacente</b></li></ul>
      <div class="ce-tw"><table class="tbl"><thead><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr></thead><tbody>
      <tr><td><b>Seno</b></td><td>1/2</td><td>√2/2</td><td>√3/2</td></tr>
      <tr><td><b>Cosseno</b></td><td>√3/2</td><td>√2/2</td><td>1/2</td></tr></tbody></table></div>` }
  ],
  bizus: ['Linha vezes coluna.', 'Cruz e menos.', 'Triângulo é metade do retângulo.', 'Dobrou tudo: área 4, volume 8.', 'Seno é oposto sobre hipotenusa.'],
  jogos: [
    { id: 'xw-j1', tipo: 'liga', t: 'Dá para multiplicar?', op: ['Dá', 'Não dá'], itens: [
      { q: '3 × 2 com 2 × 4', r: 0, e: 'O 2 e o 2 coincidem.' }, { q: '3 × 2 com 3 × 2', r: 1, e: 'São 2 colunas e 3 linhas.' }] },
    { id: 'xw-j2', tipo: 'liga', t: 'Qual é o determinante?', op: ['0', '7'], itens: [
      { q: 'Linhas (3, 1) e (2, 3)', r: 1, e: '9 − 2 = 7.' }, { q: 'Linhas (1, 2) e (3, 6)', r: 0, e: 'As linhas são proporcionais: 6 − 6.' }] },
    { id: 'xw-j3', tipo: 'liga', t: 'Qual é a área?', op: ['12', '24'], itens: [
      { q: 'Triângulo de base 6 e altura 4', r: 0, e: '6 × 4 ÷ 2.' }, { q: 'Retângulo de 6 por 4', r: 1, e: '6 × 4.' }] },
    { id: 'xw-j4', tipo: 'liga', t: 'Quantas vezes aumenta?', op: ['4', '8'], itens: [
      { q: 'A área, quando os lados dobram', r: 0, e: '2 × 2.' }, { q: 'O volume, quando todas as medidas dobram', r: 1, e: '2 × 2 × 2.' }] },
    { id: 'xw-j5', tipo: 'liga', t: 'Triângulo 3-4-5: ângulo oposto ao lado 3', op: ['3/5', '4/5', '3/4'], itens: [
      { q: 'Seno', r: 0, e: 'Oposto ÷ hipotenusa.' }, { q: 'Cosseno', r: 1, e: 'Adjacente ÷ hipotenusa.' }, { q: 'Tangente', r: 2, e: 'Oposto ÷ adjacente.' }] }
  ],
  fonte: {},
  lei: [],
  subs: [['mat', 'Matrizes'], ['det', 'Determinante'], ['are', 'Áreas'], ['vol', 'Volumes'], ['tri', 'Triângulo retângulo']],
  tec: [],
  cards: [
    { id: 'xw-c1', f: 'Quando dá para multiplicar matrizes?', v: '<b>Colunas</b> da primeira = <b>linhas</b> da segunda' },
    { id: 'xw-c2', f: 'A × B é igual a B × A?', v: '<b>Nem sempre</b>' },
    { id: 'xw-c3', f: 'Determinante 2 × 2?', v: 'Diagonal principal <b>−</b> a outra' },
    { id: 'xw-c4', f: 'Duas linhas iguais: qual é o determinante?', v: '<b>Zero</b>' },
    { id: 'xw-c5', f: 'Área do triângulo?', v: 'Base × altura <b>÷ 2</b>' },
    { id: 'xw-c6', f: 'Área do trapézio?', v: 'Soma das bases × altura <b>÷ 2</b>' },
    { id: 'xw-c7', f: 'Dobrou os lados: e a área?', v: 'Fica <b>4 vezes</b> maior' },
    { id: 'xw-c8', f: 'Volume da caixa?', v: 'Comprimento × largura × <b>altura</b>' },
    { id: 'xw-c9', f: 'Volume do cubo?', v: 'Aresta <b>ao cubo</b>' },
    { id: 'xw-c10', f: 'Volume do cilindro?', v: '<b>π × raio² × altura</b>' },
    { id: 'xw-c11', f: 'Pitágoras?', v: 'Hipotenusa² = cateto² + cateto²' },
    { id: 'xw-c12', f: 'O que é o seno?', v: 'Cateto <b>oposto</b> ÷ hipotenusa' },
    { id: 'xw-c13', f: 'Quanto mede a volta do círculo?', v: '<b>2 × π × raio</b>' },
    { id: 'xw-c14', f: 'O que é matriz transposta?', v: 'As <b>linhas</b> viram <b>colunas</b>' },
    { id: 'xw-c15', f: 'Dobrou a aresta: e o volume?', v: 'Fica <b>8 vezes</b> maior' },
    { id: 'xw-c16', f: 'Área de uma calçada em volta?', v: 'Área de <b>fora</b> − área de <b>dentro</b>' },
    { id: 'xw-c17', f: 'Área do quadrado pela diagonal?', v: 'Diagonal² <b>÷ 2</b>' },
    { id: 'xw-c18', f: 'Quanto é o seno de 30°?', v: '<b>1/2</b>' },
    { id: 'xw-c19', f: 'Como se multiplicam matrizes?', v: '<b>Linha</b> vezes <b>coluna</b>, e some' }
  ],
  questoes: [
    { id: 'xw-ce01', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 2, k: 'xw-c1', q: 'O produto de uma matriz 2 × 3 por uma matriz 3 × 4 é uma matriz 2 × 4.', gab: 'C', com: 'Os números <b>de dentro</b> coincidem; os de fora dão o tamanho.' },
    { id: 'xw-ce02', b: 'Cebraspe', tipo: 'CE', s: 'are', d: 2, k: 'xw-c5', q: 'Um triângulo com base de 10 cm e altura de 6 cm tem área de 30 cm².', gab: 'C', com: '10 × 6 ÷ <b>2</b> = 30.' },
    { id: 'xw-ce03', b: 'Cebraspe', tipo: 'CE', s: 'mat', d: 3, k: 'xw-c2', pg: 'x', q: 'Para matrizes quadradas A e B de mesma ordem, o produto A × B é sempre igual ao produto B × A.', gab: 'E', x: ['é sempre igual ao', 'pode ser diferente do'], com: '<b>O correto seria:</b> na multiplicação de matrizes, a <b>ordem importa</b>.' },
    { id: 'xw-ce04', b: 'Cebraspe', tipo: 'CE', s: 'det', d: 2, k: 'xw-c3', q: 'É igual a 2 o determinante da matriz cuja primeira linha é (3, 5) e cuja segunda linha é (2, 4).', gab: 'C', com: '3 × 4 − 5 × 2 = 12 − 10 = <b>2</b>.' },
    { id: 'xw-ce05', b: 'Cebraspe', tipo: 'CE', s: 'are', d: 2, k: 'xw-c7', pg: 'k', q: 'Quando se dobra o lado de um quadrado, a área fica duas vezes maior.', gab: 'E', x: ['duas', 'quatro'], com: '<b>O correto seria:</b> 2 × 2 = <b>4</b>. Um lado de 3 m dá 9 m², e um de 6 m dá 36 m².' },
    { id: 'xw-ce06', b: 'Cebraspe', tipo: 'CE', s: 'vol', d: 2, k: 'xw-c9', pg: 'k', q: 'Um cubo com aresta de 3 cm tem volume de 9 cm³.', gab: 'E', x: ['9', '27'], com: '<b>O correto seria:</b> 3 × 3 × 3 = <b>27</b>.' },
    { id: 'xw-ce07', b: 'Cebraspe', tipo: 'CE', s: 'tri', d: 2, k: 'xw-c11', q: 'É retângulo o triângulo cujos lados medem 6 cm, 8 cm e 10 cm.', gab: 'C', com: '36 + 64 = <b>100</b>, que é 10².' },
    { id: 'xw-ce08', b: 'Cebraspe', tipo: 'CE', s: 'det', d: 3, k: 'xw-c4', q: 'Uma matriz quadrada com duas linhas iguais tem determinante igual a zero.', gab: 'C', com: 'Vale também para linhas <b>proporcionais</b>.' },
    { id: 'xw-ce09', b: 'Cebraspe', tipo: 'CE', s: 'tri', d: 2, k: 'xw-c12', pg: 't', q: 'No triângulo retângulo, o seno de um ângulo agudo é o cateto adjacente dividido pela hipotenusa.', gab: 'E', x: ['adjacente', 'oposto'], com: '<b>O correto seria:</b> com o cateto adjacente, tem-se o <b>cosseno</b>.' },
    { id: 'xw-fgv01', b: 'FGV', tipo: 'ME', s: 'are', d: 3, k: 'xw-c16', pg: 'kk-kk', q: 'Um jardim retangular de 10 m por 6 m será cercado, por fora, por uma calçada de 1 m de largura. A área da calçada será de:',
      alt: ['17 m²;', '32 m²;', '36 m²;', '60 m²;', '96 m².'], gab: 2, com: 'Com a calçada, são 12 m por 8 m: 96 − <b>60</b> = 36.', ex: ['Somou só 1 m a cada lado do jardim.', 'Esqueceu os quatro cantos.', '', 'É a área do jardim.', 'É a área do jardim com a calçada.'] },
    { id: 'xw-fgv02', b: 'FGV', tipo: 'ME', s: 'vol', d: 3, k: 'xw-c10', pg: 'k-kkk', q: 'Um reservatório cilíndrico tem raio de 1 m e altura de 5 m. Com π = 3,14, ele comporta:',
      alt: ['5.000 litros;', '15.700 litros;', '31.400 litros;', '62.800 litros;', '78.500 litros.'], gab: 1, com: '3,14 × 1² × 5 = 15,7 m³, e cada m³ tem <b>1.000 litros</b>.', ex: ['Esqueceu o π.', '', 'Multiplicou por 2 sem necessidade.', 'Usou o diâmetro no lugar do raio.', 'Elevou a altura ao quadrado, e não o raio.'] },
    { id: 'xw-fgv03', b: 'FGV', tipo: 'ME', s: 'tri', d: 3, k: 'xw-c11', pg: 'kkkk-', q: 'Uma escada de 13 m está apoiada em uma parede vertical. O pé da escada está a 5 m da parede, em piso plano. A escada toca a parede à altura de:',
      alt: ['2,6 m;', '6,5 m;', '8 m;', '9 m;', '12 m.'], gab: 4, com: '13² − 5² = 169 − 25 = 144, e √144 = <b>12</b>.', ex: ['Dividiu 13 por 5.', 'Dividiu 13 por 2.', 'Subtraiu 5 de 13.', 'Tirou a média de 5 e 13.', ''] },
    { id: 'xw-fgv04', b: 'FGV', tipo: 'ME', s: 'mat', d: 3, k: 'xw-c19', pg: 'kkk-k', q: 'A matriz A tem as linhas (2, 3) e (1, 4). A matriz coluna B tem, de cima para baixo, os números 10 e 20. O produto A × B é a coluna formada, de cima para baixo, por:',
      alt: ['40 e 110;', '50 e 50;', '70 e 60;', '80 e 90;', '150 e 150.'], gab: 3, com: '2 × 10 + 3 × 20 = <b>80</b> e 1 × 10 + 4 × 20 = <b>90</b>.', ex: ['Usou as colunas de A no lugar das linhas.', 'Multiplicou tudo só pelo 10.', 'Trocou o 10 pelo 20.', '', 'Somou os números antes de multiplicar.'] },
    { id: 'xw-fgv05', b: 'FGV', tipo: 'ME', s: 'det', d: 3, k: 'xw-c3', pg: '-kkkk', q: 'Uma matriz tem as linhas (x, 3) e (4, 2). Para que o determinante seja zero, x deve ser igual a:',
      alt: ['6;', '8;', '12;', '14;', '24.'], gab: 0, com: '2x − 12 = 0, e x = <b>6</b>.', ex: ['', 'Multiplicou 4 por 2.', 'Esqueceu de dividir por 2.', 'Somou 2 a 12.', 'Multiplicou 12 por 2, em vez de dividir.'] },
    { id: 'xw-fgv06', b: 'FGV', tipo: 'ME', s: 'tri', d: 3, k: 'xw-c18', pg: 'k-kkk', q: 'Uma rampa reta tem 10 m de comprimento e forma um ângulo de 30° com o piso plano. A altura do ponto mais alto da rampa é de:',
      alt: ['3 m;', '5 m;', '5,8 m;', '8,7 m;', '20 m.'], gab: 1, com: '10 × <b>sen 30°</b> = 10 × 0,5 = 5.', ex: ['Dividiu 30 por 10.', '', 'Usou a tangente no lugar do seno.', 'Usou o cosseno no lugar do seno.', 'Dividiu 10 por 0,5, em vez de multiplicar.'] },
    { id: 'xw-fgv07', b: 'FGV', tipo: 'ME', s: 'are', d: 3, k: 'xw-c13', pg: 'kkk-k', q: 'Uma pessoa dá 3 voltas completas em torno de uma praça circular de raio 20 m. Com π = 3,14, ela percorre:',
      alt: ['62,8 m;', '125,6 m;', '188,4 m;', '376,8 m;', '1.256 m.'], gab: 3, com: 'Cada volta tem 2 × 3,14 × 20 = <b>125,6 m</b>.', ex: ['Contou só meia volta.', 'Contou só uma volta.', 'Esqueceu de multiplicar por 2.', '', 'Usou a fórmula da área.'] },
    { id: 'xw-fcc01', b: 'FCC', tipo: 'ME', s: 'det', d: 2, k: 'xw-c3', pg: '-kkkk', q: 'O determinante da matriz de linhas (4, 1) e (2, 3) é',
      alt: ['10.', '12.', '14.', '20.', '24.'], gab: 0, com: '4 × 3 − 1 × 2 = <b>10</b>.', ex: ['', 'Esqueceu de subtrair 2.', 'Somou, em vez de subtrair.', 'Dobrou o resultado.', 'Multiplicou os quatro números.'] },
    { id: 'xw-fcc02', b: 'FCC', tipo: 'ME', s: 'vol', d: 2, k: 'xw-c8', pg: 'kk-kk', q: 'O volume de uma caixa com medidas internas de 4 cm, 5 cm e 6 cm é',
      alt: ['15 cm³.', '60 cm³.', '120 cm³.', '148 cm³.', '240 cm³.'], gab: 2, com: '4 × 5 × 6 = <b>120</b>.', ex: ['Somou as medidas.', 'Dividiu o volume por 2.', '', 'Somou as áreas das seis faces.', 'Dobrou o volume.'] },
    { id: 'xw-fcc03', b: 'FCC', tipo: 'ME', s: 'are', d: 2, k: 'xw-c6', pg: 'kkkk-', q: 'A área de um trapézio com bases de 10 m e 6 m e altura de 4 m é',
      alt: ['16 m².', '20 m².', '24 m².', '30 m².', '32 m².'], gab: 4, com: '(10 + 6) × 4 ÷ 2 = <b>32</b>.', ex: ['Somou só as bases.', 'Somou as três medidas.', 'Usou só a base menor.', 'Multiplicou as bases e dividiu por 2.', ''] },
    { id: 'xw-fcc04', b: 'FCC', tipo: 'ME', s: 'tri', d: 2, k: 'xw-c11', pg: 'k-kkk', q: 'A diagonal de um retângulo de 9 cm por 12 cm mede',
      alt: ['10,5 cm.', '15 cm.', '21 cm.', '42 cm.', '108 cm.'], gab: 1, com: '81 + 144 = 225, e √225 = <b>15</b>.', ex: ['Tirou a média dos lados.', '', 'Somou os lados.', 'É o perímetro.', 'Multiplicou os lados.'] },
    { id: 'xw-fcc05', b: 'FCC', tipo: 'ME', s: 'mat', d: 1, k: 'xw-c14', pg: 'ccc-c', q: 'A matriz transposta de uma matriz A é obtida',
      alt: ['trocando o sinal de todos os elementos.', 'multiplicando A por ela mesma.', 'somando 1 a cada elemento.', 'trocando as linhas pelas colunas.', 'dividindo os elementos pelo determinante.'], gab: 3, com: 'Uma matriz 2 × 3 vira <b>3 × 2</b>.', ex: ['Essa é a matriz oposta.', 'Esse é o quadrado de A.', 'Essa operação não gera a transposta.', '', 'Essa operação não gera a transposta.'] },
    { id: 'xw-fcc06', b: 'FCC', tipo: 'ME', s: 'are', d: 3, k: 'xw-c17', pg: 'kkk-k', q: 'A área de um quadrado com diagonal de 10 cm é',
      alt: ['20 cm².', '25 cm².', '40 cm².', '50 cm².', '100 cm².'], gab: 3, com: '10² ÷ 2 = <b>50</b>.', ex: ['Dobrou a diagonal.', 'Usou lado de 5 cm.', 'Multiplicou a diagonal por 4.', '', 'Usou a diagonal como lado.'] },
    { id: 'xw-fcc07', b: 'FCC', tipo: 'ME', s: 'vol', d: 3, k: 'xw-c15', pg: 'kkkk-', q: 'Se a aresta de um cubo dobra, o volume é multiplicado por',
      alt: ['2.', '3.', '4.', '6.', '8.'], gab: 4, com: '2 × 2 × 2 = <b>8</b>.', ex: ['Dobrou só uma das medidas.', 'Contou as dimensões.', 'É o que ocorre com a área de cada face.', 'Somou 2 + 2 + 2.', ''] },
    { id: 'xw-fcc08', b: 'FCC', tipo: 'ME', s: 'mat', d: 3, k: 'xw-c1', pg: 'kk-kk', q: 'A matriz A é 2 × 3, e a matriz B é 3 × 2. O número de elementos do produto A × B é',
      alt: ['2.', '3.', '4.', '6.', '9.'], gab: 2, com: 'O resultado é uma matriz <b>2 × 2</b>.', ex: ['É só o número de linhas do resultado.', 'É o número de colunas de A.', '', 'É o número de elementos de A.', 'É o número de elementos de B × A.'] }
  ]
});
